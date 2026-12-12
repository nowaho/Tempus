import type { Session } from "@/entities/Session";

const DAY_MS = 24 * 60 * 60 * 1000;
const HOUR_MS = 60 * 60 * 1000;

export const WEEK_LABELS = ["M", "T", "W", "T", "F", "S", "S"];

export interface WeeklyDayStatistic {
  /** 0 is Monday and 6 is Sunday. */
  index: number;
  /** Local midnight of the day. */
  timestamp: number;
  hours: number;
}

export interface WeeklyStatisticData {
  labels: string[];
  hours: number[];
  totalHours: number;
  /** Average focus time per day that has at least one session. */
  averageHours: number;
  bestDay: WeeklyDayStatistic | null;
  range: { from: number; to: number };
}

/** Returns the Monday that starts the week containing `date`. */
export function getWeekStart(date: Date): Date {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const daysSinceMonday = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - daysSinceMonday);
  return start;
}

/** The current week runs from Monday 00:00 up to now. */
export function getWeeklyStatisticRange(now: number): {
  from: number;
  to: number;
} {
  return {
    from: getWeekStart(new Date(now)).getTime(),
    to: now,
  };
}

function roundHours(value: number): number {
  return Math.round(value * 100) / 100;
}

function getSessionFocusMs(session: Session): number {
  if (session.endedAt === null) {
    return 0;
  }

  const finalPause =
    session.pausedAt === null
      ? 0
      : Math.max(0, session.endedAt - session.pausedAt);

  return Math.max(
    0,
    session.endedAt -
      session.startedAt -
      session.pausedDuration -
      finalPause,
  );
}

function getDayIndex(startedAt: number, weekStart: Date): number | null {
  const day = new Date(startedAt);
  day.setHours(0, 0, 0, 0);

  // Rounding keeps the index correct across daylight-saving transitions.
  const index = Math.round((day.getTime() - weekStart.getTime()) / DAY_MS);
  return index >= 0 && index < WEEK_LABELS.length ? index : null;
}

/**
 * Groups completed session focus time by the day the session started during
 * the week that contains `now`.
 */
export function getWeeklyStatistic(
  sessions: Session[],
  now: number,
): WeeklyStatisticData {
  const weekStart = getWeekStart(new Date(now));
  const hours = WEEK_LABELS.map(() => 0);

  for (const session of sessions) {
    const index = getDayIndex(session.startedAt, weekStart);
    if (index === null) {
      continue;
    }
    hours[index] += getSessionFocusMs(session) / HOUR_MS;
  }

  const roundedHours = hours.map(roundHours);
  const totalHours = roundHours(
    roundedHours.reduce((sum, value) => sum + value, 0),
  );
  const activeDays = roundedHours.filter((value) => value > 0);
  const averageHours =
    activeDays.length === 0 ? 0 : roundHours(totalHours / activeDays.length);

  let bestDayIndex: number | null = null;
  for (let index = 0; index < roundedHours.length; index += 1) {
    if (
      roundedHours[index] > 0 &&
      (bestDayIndex === null || roundedHours[index] > roundedHours[bestDayIndex])
    ) {
      bestDayIndex = index;
    }
  }

  let bestDay: WeeklyDayStatistic | null = null;
  if (bestDayIndex !== null) {
    const bestDate = new Date(weekStart);
    bestDate.setDate(bestDate.getDate() + bestDayIndex);
    bestDay = {
      index: bestDayIndex,
      timestamp: bestDate.getTime(),
      hours: roundedHours[bestDayIndex],
    };
  }

  return {
    labels: [...WEEK_LABELS],
    hours: roundedHours,
    totalHours,
    averageHours,
    bestDay,
    range: getWeeklyStatisticRange(now),
  };
}
