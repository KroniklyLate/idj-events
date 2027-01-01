/**
 * Seasonal theme calendar for idj.events.
 * Dates are visitor-local and must be resolved on the client after mount.
 * Change the month/day boundaries and Easter lead time here.
 */

export type SeasonId = "winter" | "spring" | "fall";

export type MonthDay = {
  month: number;
  day: number;
};

export const seasonConfig = {
  /** Days before Western Easter when spring/summer begins. */
  springLeadDays: 14,
  springSummerEnd: { month: 8, day: 31 } satisfies MonthDay,
  fallStart: { month: 9, day: 1 } satisfies MonthDay,
  fallEnd: { month: 11, day: 30 } satisfies MonthDay,
  winterStart: { month: 12, day: 1 } satisfies MonthDay,
  overrideParam: "season",
  overlayDelayMs: 1800,
  overlayFadeMs: 700,
  dprCap: 1.5,
  mobileMaxWidth: 767,
  particles: {
    winter: { desktop: 36, mobile: 18 },
    spring: { desktop: 16, mobile: 9 },
    fall: { desktop: 12, mobile: 7 },
  },
  /**
   * Optional hero photo per season. Leave null to keep the existing page photo.
   * Set a public path later, e.g. "/images/hero-winter.jpg".
   */
  heroImage: {
    winter: null,
    spring: null,
    fall: null,
  } as Record<SeasonId, string | null>,
};

const SEASON_IDS: SeasonId[] = ["winter", "spring", "fall"];

function compareMonthDay(month: number, day: number, bound: MonthDay) {
  if (month !== bound.month) return month - bound.month;
  return day - bound.day;
}

function addDays(year: number, month: number, day: number, delta: number) {
  const date = new Date(year, month - 1, day + delta);
  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
  };
}

/** Anonymous Gregorian / Meeus algorithm for Western Easter Sunday. */
export function westernEasterSunday(year: number): MonthDay & { year: number } {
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
  return { year, month, day };
}

export function springStartForYear(year: number): MonthDay & { year: number } {
  const easter = westernEasterSunday(year);
  const start = addDays(year, easter.month, easter.day, -seasonConfig.springLeadDays);
  return start;
}

export function seasonForDate(date: Date): SeasonId {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if (compareMonthDay(month, day, seasonConfig.winterStart) >= 0) {
    return "winter";
  }

  const springStart = springStartForYear(year);
  if (
    springStart.year === year &&
    compareMonthDay(month, day, springStart) < 0
  ) {
    return "winter";
  }

  if (compareMonthDay(month, day, seasonConfig.springSummerEnd) <= 0) {
    return "spring";
  }

  if (
    compareMonthDay(month, day, seasonConfig.fallStart) >= 0 &&
    compareMonthDay(month, day, seasonConfig.fallEnd) <= 0
  ) {
    return "fall";
  }

  return "winter";
}

export function parseSeasonOverride(search: string): SeasonId | null {
  const value = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search)
    .get(seasonConfig.overrideParam)
    ?.trim()
    .toLowerCase();
  if (value && SEASON_IDS.includes(value as SeasonId)) {
    return value as SeasonId;
  }
  return null;
}

export function resolveSeason(date: Date, search = ""): SeasonId {
  return parseSeasonOverride(search) ?? seasonForDate(date);
}

export function seasonHeroImage(season: SeasonId, fallback: string) {
  return seasonConfig.heroImage[season] ?? fallback;
}

export function isSeasonId(value: string | null | undefined): value is SeasonId {
  return Boolean(value && SEASON_IDS.includes(value as SeasonId));
}
