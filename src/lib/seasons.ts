export type SeasonPhase = "lead" | "full";

export interface MonthDay {
  month: number;
  day: number;
}

export interface SeasonWindow {
  id: string;
  enabled: boolean;
  /** Fixed main window, inclusive. May wrap the year end. */
  start?: MonthDay;
  end?: MonthDay;
  /** Moving window for a given year (e.g. Easter). Wins over start/end. Null means inactive that year. */
  window?: (year: number) => { start: MonthDay; end: MonthDay } | null;
  /** Days before `start` where the subtle lead-in applies. */
  leadDays: number;
  /** Higher wins when two seasons are in the same phase. */
  priority: number;
}

export interface ActiveSeason {
  season: string;
  phase: SeasonPhase;
}

export interface SeasonOverride {
  season?: string | null;
  phase?: string | null;
}

export const SEASON_TIME_ZONE = "Africa/Nairobi";

const toKey = ({ month, day }: MonthDay) => month * 100 + day;

// 2000 is a leap year, so Feb 29 stays valid when shifting.
function shiftDays(md: MonthDay, days: number): MonthDay {
  const d = new Date(Date.UTC(2000, md.month - 1, md.day + days));
  return { month: d.getUTCMonth() + 1, day: d.getUTCDate() };
}

function inRange(key: number, start: number, end: number) {
  return start <= end ? key >= start && key <= end : key >= start || key <= end;
}

/** Easter Sunday for a Gregorian year (anonymous Meeus/Jones/Butcher algorithm). */
export function getEasterSunday(year: number): MonthDay {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return { month, day };
}

/** Good Friday through Easter Monday. */
export function getEasterWindow(year: number) {
  const easter = getEasterSunday(year);
  return { start: shiftDays(easter, -2), end: shiftDays(easter, 1) };
}

/** A window of `days` either side of an estimated date. Null when the year has no entry. */
export function getWindowAround(date: MonthDay | undefined, days: number) {
  if (!date) return null
  return { start: shiftDays(date, -days), end: shiftDays(date, days) }
}

function resolveWindow(season: SeasonWindow, year: number) {
  if (season.window) return season.window(year);
  if (season.start && season.end) return { start: season.start, end: season.end };
  return null;
}

export function getNairobiParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: SEASON_TIME_ZONE,
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(date);
  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value);
  return { year: get("year"), month: get("month"), day: get("day") };
}

/** Year the season is "for": Christmas uses the current year, New Year the year being closed. */
export function getEndingYear(date: Date) {
  const { year, month } = getNairobiParts(date);
  return month === 12 ? year : year - 1;
}

export function getActiveSeason(
  date: Date,
  seasons: SeasonWindow[],
  override?: SeasonOverride,
): ActiveSeason | null {
  const forcedPhase =
    override?.phase === "lead" || override?.phase === "full"
      ? override.phase
      : null;

  if (override?.season === "none") return null;
  if (override?.season) {
    const found = seasons.find((s) => s.id === override.season);
    return found ? { season: found.id, phase: forcedPhase ?? "full" } : null;
  }

  const { year, month, day } = getNairobiParts(date);
  const key = month * 100 + day;

  let best: { season: SeasonWindow; phase: SeasonPhase } | null = null;
  const rank = (c: { season: SeasonWindow; phase: SeasonPhase }) =>
    (c.phase === "full" ? 1000 : 0) + c.season.priority;

  for (const season of seasons) {
    if (!season.enabled) continue;
    const win = resolveWindow(season, year);
    if (!win) continue;
    const start = toKey(win.start);
    const end = toKey(win.end);
    let phase: SeasonPhase | null = null;
    if (inRange(key, start, end)) {
      phase = "full";
    } else if (season.leadDays > 0) {
      const leadStart = toKey(shiftDays(win.start, -season.leadDays));
      const leadEnd = toKey(shiftDays(win.start, -1));
      if (inRange(key, leadStart, leadEnd)) phase = "lead";
    }
    if (!phase) continue;
    const candidate = { season, phase };
    if (!best || rank(candidate) > rank(best)) best = candidate;
  }

  if (!best) return null;
  return { season: best.season.id, phase: forcedPhase ?? best.phase };
}
