import { test } from 'node:test'
import assert from 'node:assert/strict'
import { enquirySchema } from './enquiry.ts'
import {
  OFFERS_NOTICE_VERSION,
  OFFERS_OPT_OUT_HELP,
  OFFERS_OPT_OUT_LABEL,
  contactProperties,
  offersChoice,
  offersStatus,
  segmentFor,
} from './marketing.ts'

const base = { type: 'booking', fullName: 'Test Guest', phone: '0700000000', email: 'guest@example.com', termsAccepted: true }
const now = new Date('2026-12-27T10:03:00.000Z')

test('notice wording is tied to its version', () => {
  assert.equal(OFFERS_NOTICE_VERSION, 'booking-optout-v1')
  assert.equal(OFFERS_OPT_OUT_LABEL, "Don't send me offers or event news by email.")
  assert.equal(
    OFFERS_OPT_OUT_HELP,
    "Otherwise we'll email you a few times a year. You can unsubscribe at any time.",
  )
})

test('a missing box is told apart from a ticked or unticked one', () => {
  assert.equal(enquirySchema.parse(base).marketingOptOut, undefined)
  assert.equal(offersChoice(enquirySchema.parse(base)), 'unknown')
  assert.equal(offersChoice(enquirySchema.parse({ ...base, marketingOptOut: true })), 'opted_out')
  assert.equal(offersChoice(enquirySchema.parse({ ...base, marketingOptOut: false })), 'subscribe')
  assert.equal(enquirySchema.safeParse({ ...base, marketingOptOut: 'false' }).success, false)
})

test('the old opt-in field never adds anyone', () => {
  assert.equal(offersChoice(enquirySchema.parse({ ...base, marketingOptIn: true })), 'unknown')
})

test('team email status', () => {
  const status = (extra: object) => offersStatus(enquirySchema.parse({ ...base, ...extra }))
  assert.equal(status({ marketingOptOut: true }), 'No, opted out')
  assert.equal(status({ marketingOptOut: false }), 'Yes, did not opt out')
  assert.equal(status({}), 'No')
})

test('terms must be accepted, and only true counts', () => {
  assert.equal(enquirySchema.parse(base).termsAccepted, true)
  for (const termsAccepted of [undefined, false, 'true', 1, null]) {
    const result = enquirySchema.safeParse({ ...base, termsAccepted })
    assert.equal(result.success, false)
    assert.equal(result.error?.issues[0].path.join('.'), 'termsAccepted')
  }
})

test('accepting terms says nothing about offers', () => {
  assert.equal(offersChoice(enquirySchema.parse(base)), 'unknown')
})

test('segment choice', () => {
  assert.equal(segmentFor('Wedding & Ceremony'), 'weddings')
  assert.equal(segmentFor('Team Building & Retreat'), 'corporate')
  for (const type of ['Picnic & Day Out', 'Accommodation', 'Photoshoot & Filming', 'Other', '', 'constructor']) {
    assert.equal(segmentFor(type), 'general')
  }
})

test('contact fields use the preferred date', () => {
  const enquiry = enquirySchema.parse({
    ...base,
    eventType: 'Wedding & Ceremony',
    preferredDate: '2027-08-14',
    checkInDate: '2027-01-01',
    budget: 'Above KSh 50,000',
    message: 'Hello',
    marketingOptOut: false,
  })
  assert.deepEqual(contactProperties(enquiry, now), {
    event_type: 'Wedding & Ceremony',
    event_date: '2027-08-14',
    consent_at: '2026-12-27T10:03:00.000Z',
    consent_version: 'booking-optout-v1',
  })
})

test('accommodation uses the check-in date', () => {
  const enquiry = enquirySchema.parse({
    ...base,
    eventType: 'Accommodation',
    preferredDate: '2027-01-01',
    checkInDate: '2027-09-02',
  })
  assert.equal(contactProperties(enquiry, now).event_date, '2027-09-02')
})

test('empty fields are left out', () => {
  assert.deepEqual(contactProperties(enquirySchema.parse(base), now), {
    consent_at: '2026-12-27T10:03:00.000Z',
    consent_version: 'booking-optout-v1',
  })
})
