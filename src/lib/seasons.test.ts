import { test } from 'node:test'
import assert from 'node:assert/strict'
import { getActiveSeason, getEndingYear, type SeasonWindow } from './seasons.ts'

const seasons: SeasonWindow[] = [
  { id: 'christmas', enabled: true, start: { month: 12, day: 20 }, end: { month: 12, day: 30 }, leadDays: 7, priority: 10 },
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
