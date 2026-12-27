import { test } from 'node:test'
import assert from 'node:assert/strict'
import { enquirySchema } from './enquiry.ts'
import { CONSENT_TEXT, CONSENT_VERSION, contactProperties, segmentFor } from './marketing.ts'

const base = { type: 'booking', fullName: 'Test Guest', phone: '0700000000', email: 'guest@example.com' }
const now = new Date('2026-12-27T10:03:00.000Z')

test('consent wording is tied to its version', () => {
  assert.equal(CONSENT_VERSION, 'booking-v1')
  assert.equal(
    CONSENT_TEXT,
    'Email me occasional offers and event news from GreenTulip Gardens. I can unsubscribe at any time.',
  )
})

test('no consent unless given', () => {
  assert.equal(enquirySchema.parse(base).marketingOptIn, false)
  assert.equal(enquirySchema.parse({ ...base, marketingOptIn: false }).marketingOptIn, false)
  assert.equal(enquirySchema.parse({ ...base, marketingOptIn: true }).marketingOptIn, true)
  assert.equal(enquirySchema.safeParse({ ...base, marketingOptIn: 'false' }).success, false)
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
    marketingOptIn: true,
  })
  assert.deepEqual(contactProperties(enquiry, now), {
    event_type: 'Wedding & Ceremony',
    event_date: '2027-08-14',
    consent_at: '2026-12-27T10:03:00.000Z',
    consent_version: 'booking-v1',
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
    consent_version: 'booking-v1',
  })
})
