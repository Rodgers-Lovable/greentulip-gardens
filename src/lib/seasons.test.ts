import { test } from 'node:test'
import assert from 'node:assert/strict'
import { getActiveSeason, getEasterSunday, getEasterWindow, getEndingYear, getWindowAround, type MonthDay, type SeasonWindow } from './seasons.ts'

const seasons: SeasonWindow[] = [
  { id: 'christmas', enabled: true, start: { month: 12, day: 20 }, end: { month: 12, day: 30 }, leadDays: 7, priority: 10 },
  { id: 'valentines', enabled: true, start: { month: 2, day: 7 }, end: { month: 2, day: 14 }, leadDays: 7, priority: 10 },
  { id: 'easter', enabled: true, window: getEasterWindow, leadDays: 7, priority: 10 },
  { id: 'newyear', enabled: true, start: { month: 12, day: 31 }, end: { month: 1, day: 2 }, leadDays: 7, priority: 20 },
]

// Noon Nairobi (UTC+3) on the given date.
const at = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d, 9))
const at2026 = (m: number, d: number) => getActiveSeason(at(2026, m, d), seasons)

test('christmas lead-in', () => {
  assert.deepEqual(at2026(12, 13), { season: 'christmas', phase: 'lead' })
  assert.deepEqual(at2026(12, 19), { season: 'christmas', phase: 'lead' })
})

test('christmas full', () => {
  assert.deepEqual(at2026(12, 20), { season: 'christmas', phase: 'full' })
  assert.deepEqual(at2026(12, 23), { season: 'christmas', phase: 'full' })
})

test('christmas full beats new year lead-in', () => {
  assert.deepEqual(at2026(12, 24), { season: 'christmas', phase: 'full' })
  assert.deepEqual(at2026(12, 30), { season: 'christmas', phase: 'full' })
})

test('new year wraps the year end', () => {
  assert.deepEqual(at2026(12, 31), { season: 'newyear', phase: 'full' })
  assert.deepEqual(at2026(1, 1), { season: 'newyear', phase: 'full' })
  assert.deepEqual(at2026(1, 2), { season: 'newyear', phase: 'full' })
})

test('out of season', () => {
  assert.equal(at2026(12, 5), null)
  assert.equal(at2026(12, 12), null)
  assert.equal(at2026(1, 3), null)
  assert.equal(at2026(7, 1), null)
})

test('uses Nairobi time, not UTC', () => {
  // 22:00 UTC on Dec 30 is already Dec 31 in Nairobi.
  const d = new Date(Date.UTC(2026, 11, 30, 22))
  assert.deepEqual(getActiveSeason(d, seasons), { season: 'newyear', phase: 'full' })
})

test('disabled season is skipped', () => {
  const off = seasons.map((s) => (s.id === 'christmas' ? { ...s, enabled: false } : s))
  assert.deepEqual(getActiveSeason(at(2026, 12, 24), off), { season: 'newyear', phase: 'lead' })
})

test('override params', () => {
  const d = at(2026, 7, 1)
  assert.deepEqual(getActiveSeason(d, seasons, { season: 'newyear' }), { season: 'newyear', phase: 'full' })
  assert.deepEqual(getActiveSeason(d, seasons, { season: 'christmas', phase: 'lead' }), { season: 'christmas', phase: 'lead' })
  assert.equal(getActiveSeason(at(2026, 12, 23), seasons, { season: 'none' }), null)
  assert.equal(getActiveSeason(d, seasons, { season: 'bogus' }), null)
  assert.deepEqual(getActiveSeason(at(2026, 12, 23), seasons, { phase: 'lead' }), { season: 'christmas', phase: 'lead' })
})

test('ending year', () => {
  assert.equal(getEndingYear(at(2026, 12, 31)), 2026)
  assert.equal(getEndingYear(at(2027, 1, 1)), 2026)
})

test('easter sunday', () => {
  assert.deepEqual(getEasterSunday(2025), { month: 4, day: 20 })
  assert.deepEqual(getEasterSunday(2026), { month: 4, day: 5 })
  assert.deepEqual(getEasterSunday(2027), { month: 3, day: 28 })
  assert.deepEqual(getEasterSunday(2028), { month: 4, day: 16 })
  assert.deepEqual(getEasterSunday(2030), { month: 4, day: 21 })
})

test('easter 2027 windows', () => {
  const at27 = (m: number, d: number) => getActiveSeason(at(2027, m, d), seasons)
  assert.deepEqual(at27(3, 26), { season: 'easter', phase: 'full' })
  assert.deepEqual(at27(3, 28), { season: 'easter', phase: 'full' })
  assert.deepEqual(at27(3, 29), { season: 'easter', phase: 'full' })
  assert.equal(at27(3, 30), null)
  assert.deepEqual(at27(3, 19), { season: 'easter', phase: 'lead' })
  assert.deepEqual(at27(3, 25), { season: 'easter', phase: 'lead' })
  assert.equal(at27(3, 18), null)
})

test('easter window moves each year', () => {
  assert.deepEqual(getActiveSeason(at(2026, 4, 3), seasons), { season: 'easter', phase: 'full' })
  assert.equal(getActiveSeason(at(2026, 3, 26), seasons), null)
  assert.deepEqual(getActiveSeason(at(2026, 3, 27), seasons), { season: 'easter', phase: 'lead' })
})

test('valentines windows', () => {
  const at26 = (m: number, d: number) => getActiveSeason(at(2026, m, d), seasons)
  assert.deepEqual(at26(2, 14), { season: 'valentines', phase: 'full' })
  assert.deepEqual(at26(2, 7), { season: 'valentines', phase: 'full' })
  assert.deepEqual(at26(2, 6), { season: 'valentines', phase: 'lead' })
  assert.deepEqual(at26(1, 31), { season: 'valentines', phase: 'lead' })
  assert.equal(at26(1, 30), null)
  assert.equal(at26(2, 15), null)
})

test('overrides for new seasons', () => {
  const d = at(2026, 7, 1)
  assert.deepEqual(getActiveSeason(d, seasons, { season: 'valentines' }), { season: 'valentines', phase: 'full' })
  assert.deepEqual(getActiveSeason(d, seasons, { season: 'easter', phase: 'lead' }), { season: 'easter', phase: 'lead' })
})

// Mirrors src/content/seasons.ts (the test runner can't resolve the @/ alias).
const eidFitrDates: Record<number, MonthDay> = { 2027: { month: 3, day: 10 }, 2028: { month: 2, day: 27 } }
const eidAdhaDates: Record<number, MonthDay> = { 2027: { month: 5, day: 17 }, 2028: { month: 5, day: 5 } }
const fixed = (id: string, start: MonthDay, end: MonthDay): SeasonWindow => ({
  id,
  enabled: true,
  start,
  end,
  leadDays: 3,
  priority: 10,
})
const kenya: SeasonWindow[] = [
  { id: 'christmas', enabled: true, start: { month: 12, day: 22 }, end: { month: 12, day: 26 }, leadDays: 3, priority: 10 },
  { id: 'valentines', enabled: true, start: { month: 2, day: 11 }, end: { month: 2, day: 14 }, leadDays: 3, priority: 10 },
  { id: 'easter', enabled: true, window: getEasterWindow, leadDays: 3, priority: 10 },
  { id: 'labourday', enabled: true, start: { month: 4, day: 29 }, end: { month: 5, day: 1 }, leadDays: 3, priority: 5 },
  fixed('madaraka', { month: 5, day: 30 }, { month: 6, day: 1 }),
  fixed('mazingira', { month: 10, day: 8 }, { month: 10, day: 10 }),
  fixed('mashujaa', { month: 10, day: 18 }, { month: 10, day: 20 }),
  fixed('jamhuri', { month: 12, day: 10 }, { month: 12, day: 12 }),
  { id: 'eidfitr', enabled: true, window: (y) => getWindowAround(eidFitrDates[y], 1), leadDays: 3, priority: 12 },
  { id: 'eidadha', enabled: true, window: (y) => getWindowAround(eidAdhaDates[y], 1), leadDays: 3, priority: 12 },
]
const k = (y: number, m: number, d: number) => getActiveSeason(at(y, m, d), kenya)

const holidays: [string, number, number, number, number][] = [
  // id, full start (month, day), holiday (month, day)
  ['labourday', 4, 29, 5, 1],
  ['madaraka', 5, 30, 6, 1],
  ['mazingira', 10, 8, 10, 10],
  ['mashujaa', 10, 18, 10, 20],
  ['jamhuri', 12, 10, 12, 12],
]

for (const [id, sm, sd, em, ed] of holidays) {
  test(`${id} windows`, () => {
    const lead = new Date(Date.UTC(2027, sm - 1, sd - 1, 9))
    const leadStart = new Date(Date.UTC(2027, sm - 1, sd - 3, 9))
    const before = new Date(Date.UTC(2027, sm - 1, sd - 4, 9))
    const after = new Date(Date.UTC(2027, em - 1, ed + 1, 9))
    assert.equal(getActiveSeason(before, kenya), null)
    assert.deepEqual(getActiveSeason(leadStart, kenya), { season: id, phase: 'lead' })
    assert.deepEqual(getActiveSeason(lead, kenya), { season: id, phase: 'lead' })
    assert.deepEqual(k(2027, sm, sd), { season: id, phase: 'full' })
    assert.deepEqual(k(2027, em, ed), { season: id, phase: 'full' })
    assert.equal(getActiveSeason(after, kenya), null)
  })
}

test('jamhuri does not collide with christmas', () => {
  assert.deepEqual(k(2027, 12, 12), { season: 'jamhuri', phase: 'full' })
  assert.equal(k(2027, 12, 13), null)
  assert.equal(k(2027, 12, 18), null)
  assert.deepEqual(k(2027, 12, 19), { season: 'christmas', phase: 'lead' })
})

test('eid al-fitr 2027 window', () => {
  assert.equal(k(2027, 3, 5), null)
  assert.deepEqual(k(2027, 3, 6), { season: 'eidfitr', phase: 'lead' })
  assert.deepEqual(k(2027, 3, 8), { season: 'eidfitr', phase: 'lead' })
  assert.deepEqual(k(2027, 3, 9), { season: 'eidfitr', phase: 'full' })
  assert.deepEqual(k(2027, 3, 11), { season: 'eidfitr', phase: 'full' })
  assert.equal(k(2027, 3, 12), null)
})

test('eid al-adha 2028 window', () => {
  assert.deepEqual(k(2028, 5, 4), { season: 'eidadha', phase: 'full' })
  assert.deepEqual(k(2028, 5, 6), { season: 'eidadha', phase: 'full' })
  assert.equal(k(2028, 5, 7), null)
})

test('eid is inactive for a year with no entry', () => {
  assert.equal(getWindowAround(undefined, 1), null)
  assert.equal(k(2029, 3, 1), null)
  assert.equal(k(2030, 4, 14), null)
  assert.deepEqual(getActiveSeason(at(2029, 7, 1), kenya, { season: 'eidfitr' }), { season: 'eidfitr', phase: 'full' })
})

test('late easter beats the labour day lead-in', () => {
  // Easter 2038 is Apr 25, so Easter Monday (Apr 26) meets the labour lead-in.
  assert.deepEqual(getEasterSunday(2038), { month: 4, day: 25 })
  assert.deepEqual(getActiveSeason(at(2038, 4, 26), kenya), { season: 'easter', phase: 'full' })
  assert.deepEqual(getActiveSeason(at(2038, 4, 27), kenya), { season: 'labourday', phase: 'lead' })
})

test('eid wins over labour day when full windows overlap', () => {
  const clash: SeasonWindow[] = kenya.map((s) =>
    s.id === 'eidadha' ? { ...s, window: () => getWindowAround({ month: 4, day: 30 }, 1) } : s,
  )
  assert.deepEqual(getActiveSeason(at(2027, 4, 30), clash), { season: 'eidadha', phase: 'full' })
  assert.deepEqual(getActiveSeason(at(2027, 5, 1), clash), { season: 'eidadha', phase: 'full' })
  assert.deepEqual(getActiveSeason(at(2027, 4, 29), clash), { season: 'eidadha', phase: 'full' })
})

test('eid beats valentines when they overlap (priority tie-break)', () => {
  const clash: SeasonWindow[] = kenya.map((s) =>
    s.id === 'eidfitr' ? { ...s, window: () => getWindowAround({ month: 2, day: 13 }, 1) } : s,
  )
  assert.deepEqual(getActiveSeason(at(2029, 2, 13), clash), { season: 'eidfitr', phase: 'full' })
  assert.deepEqual(getActiveSeason(at(2029, 2, 11), clash), { season: 'valentines', phase: 'full' })
})

test('easter 2030 sits clear of the labour day lead-in', () => {
  // Easter 2030 (Apr 21) ends Apr 22; labour lead starts Apr 26.
  assert.deepEqual(k(2030, 4, 22), { season: 'easter', phase: 'full' })
  assert.equal(k(2030, 4, 25), null)
  assert.deepEqual(k(2030, 4, 26), { season: 'labourday', phase: 'lead' })
})
