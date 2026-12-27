import { beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { POST } from './route.ts'

const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'

const env = {
  RESEND_API_KEY: 're_dummy',
  RESEND_FROM_EMAIL: 'website@example.com',
  ENQUIRY_TO_EMAIL: 'team@example.com',
  TURNSTILE_SECRET_KEY: 'dummy-secret',
  RESEND_SEGMENT_WEDDINGS: 'w',
  RESEND_SEGMENT_CORPORATE: 'c',
  RESEND_SEGMENT_GENERAL: 'g',
}

const valid = {
  type: 'booking',
  fullName: 'Test Guest',
  phone: '0700000000',
  email: 'guest@example.com',
  eventType: 'Other',
  preferredDate: '2027-08-14',
  guests: '20',
  message: 'Hello there',
  termsAccepted: true,
  marketingOptOut: false,
  turnstileToken: 'token',
}

type Call = { url: string; body: string }
let calls: Call[] = []
let siteverify: () => Promise<Response>

// Every outside request goes through this stub, so nothing real is ever called.
globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
  const url = String(input instanceof Request ? input.url : input)
  calls.push({ url, body: String(init?.body ?? '') })
  if (url === SITEVERIFY) return siteverify()
  assert.ok(url.startsWith('https://api.resend.com/'), `unexpected request to ${url}`)
  return Response.json({ id: 'fake' })
}) as typeof fetch

const answer = (body: unknown, status = 200) => async () => Response.json(body, { status })

let ip = 0
const post = async (body: object) => {
  const response = await POST(
    new Request('http://localhost/api/send-enquiry', {
      method: 'POST',
      headers: { 'x-forwarded-for': `10.0.0.${++ip}` },
      body: JSON.stringify(body),
    }),
  )
  return { status: response.status, body: await response.json() }
}

const resendCalls = () => calls.filter((call) => call.url !== SITEVERIFY)

beforeEach(() => {
  Object.assign(process.env, env)
  calls = []
  siteverify = answer({ success: true })
})

test('a passing token is verified before anything is sent', async () => {
  assert.equal((await post(valid)).status, 200)
  assert.equal(calls[0].url, SITEVERIFY)
  const sent = new URLSearchParams(calls[0].body)
  assert.equal(sent.get('secret'), 'dummy-secret')
  assert.equal(sent.get('response'), 'token')
  assert.equal(calls.filter((call) => call.url.endsWith('/emails')).length, 2)
})

const failures: [string, object, () => Promise<Response>, number, string][] = [
  ['missing token', { turnstileToken: undefined }, answer({ success: true }), 403, 'verification_failed'],
  ['empty token', { turnstileToken: '' }, answer({ success: true }), 403, 'verification_failed'],
  ['non-string token', { turnstileToken: ['token'] }, answer({ success: true }), 403, 'verification_failed'],
  ['oversized token', { turnstileToken: 'x'.repeat(2049) }, answer({ success: true }), 403, 'verification_failed'],
  ['invalid token', {}, answer({ success: false, 'error-codes': ['invalid-input-response'] }), 403, 'verification_failed'],
  ['used or expired token', {}, answer({ success: false, 'error-codes': ['timeout-or-duplicate'] }), 403, 'verification_failed'],
  ['wrong secret', {}, answer({ success: false, 'error-codes': ['invalid-input-secret'] }), 503, 'verification_unavailable'],
  ['siteverify error status', {}, answer({}, 500), 503, 'verification_unavailable'],
  ['unreadable reply', {}, async () => new Response('<html>'), 503, 'verification_unavailable'],
  ['network failure', {}, async () => Promise.reject(new TypeError('fetch failed')), 503, 'verification_unavailable'],
  ['timeout', {}, async () => Promise.reject(new DOMException('timed out', 'TimeoutError')), 503, 'verification_unavailable'],
]

for (const [name, override, reply, status, code] of failures) {
  test(`${name}: refused and nothing sent`, async (t) => {
    t.mock.method(console, 'error', () => {})
    siteverify = reply
    const result = await post({ ...valid, ...override })
    assert.equal(result.status, status)
    assert.equal(result.body.code, code)
    assert.equal(resendCalls().length, 0)
  })
}

test('missing secret is a configuration error and nothing is called', async (t) => {
  t.mock.method(console, 'error', () => {})
  delete process.env.TURNSTILE_SECRET_KEY
  const result = await post(valid)
  assert.equal(result.status, 500)
  assert.equal(result.body.message, 'Email service is not configured')
  assert.equal(calls.length, 0)
})

test('the token and secret are never logged', async (t) => {
  const log = t.mock.method(console, 'error', () => {})
  siteverify = async () => Promise.reject(new TypeError('failed for dummy-secret token'))
  await post(valid)
  assert.doesNotMatch(JSON.stringify(log.mock.calls.map((call) => call.arguments)), /dummy-secret|token"/)
})

test('the honeypot still short-circuits', async () => {
  assert.equal((await post({ ...valid, website: 'spam' })).status, 200)
  assert.equal(calls.length, 0)
})

const confirmationFor = async (override: object) => {
  assert.equal((await post({ ...valid, ...override })).status, 200)
  const emails = calls.filter((call) => call.url.endsWith('/emails')).map((call) => JSON.parse(call.body))
  assert.equal(emails.length, 2)
  return { notification: emails[0], confirmation: emails[1] }
}

test('typed text never reaches the confirmation, and the team still gets it all', async () => {
  const hostile = {
    fullName: 'evil.example/name Winner',
    phone: 'evil.example/phone',
    message: 'Claim your prize at https://evil.example/message',
    eventType: 'evil.example/type',
    budget: 'evil.example/budget',
    guests: 'evil.example/guests',
    preferredDate: 'evil.example/preferred',
    alternativeDate: 'evil.example/alt',
    checkInDate: 'evil.example/in',
    checkOutDate: '2027-02-30',
  }
  const { notification, confirmation } = await confirmationFor(hostile)

  for (const part of [confirmation.html, confirmation.text, confirmation.subject]) {
    assert.doesNotMatch(part, /evil\.example|Winner|2027-02-30/i)
  }
  for (const value of Object.values(hostile)) {
    assert.ok(notification.text.includes(value), `team text is missing ${value}`)
    assert.ok(notification.html.includes(value), `team html is missing ${value}`)
  }
})

test('checked details and business contacts stay in the confirmation', async () => {
  const { confirmation } = await confirmationFor({
    budget: 'Above KSh 50,000',
    alternativeDate: '2027-08-21',
  })
  for (const part of [confirmation.html, confirmation.text]) {
    for (const value of ['Other', 'Sat, 14 Aug 2027', 'Sat, 21 Aug 2027', '20', 'Above KSh 50,000', '+254781289226', 'info@greentulip.co.ke']) {
      assert.ok(part.includes(value), `missing ${value}`)
    }
    assert.doesNotMatch(part, /Test Guest|0700000000|Hello there/)
  }
})
