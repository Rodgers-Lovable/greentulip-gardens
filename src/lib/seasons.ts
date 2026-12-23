export type SeasonPhase = "lead" | "full";

export interface MonthDay {
  month: number;
  day: number;
}

export interface SeasonWindow {
  id: string;
  enabled: boolean;
  /** Main window, inclusive. May wrap the year end. */
  start: MonthDay;
  end: MonthDay;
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

  const { month, day } = getNairobiParts(date);
  const key = month * 100 + day;

  let best: { season: SeasonWindow; phase: SeasonPhase } | null = null;
  const rank = (c: { season: SeasonWindow; phase: SeasonPhase }) =>
    (c.phase === "full" ? 1000 : 0) + c.season.priority;

  for (const season of seasons) {
    if (!season.enabled) continue;
    const start = toKey(season.start);
    const end = toKey(season.end);
    let phase: SeasonPhase | null = null;
    if (inRange(key, start, end)) {
      phase = "full";
    } else if (season.leadDays > 0) {
      const leadStart = toKey(shiftDays(season.start, -season.leadDays));
      const leadEnd = toKey(shiftDays(season.start, -1));
      if (inRange(key, leadStart, leadEnd)) phase = "lead";
    }
    if (!phase) continue;
    const candidate = { season, phase };
    if (!best || rank(candidate) > rank(best)) best = candidate;
  }

  if (!best) return null;
  return { season: best.season.id, phase: forcedPhase ?? best.phase };
}
