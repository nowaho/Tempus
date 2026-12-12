import { useMemo, useState } from "react";
import { type Session, useSessions } from "@/entities/Session";

// TODO(future-refactor): maybe replace this feature-specific hook with a
// generic `useStatistic` hook once more statistic widgets need the same
// session range and per-day aggregation logic.

const WEEK_LABELS = ["M", "T", "W", "T", "F", "S", "S"];
const DAY_MS = 24 * 60 * 60 * 1000;
const HOUR_MS = 60 * 60 * 1000;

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
  averageHours: number;
  bestDay: WeeklyDayStatistic | null;
  /** Local midnight of the Monday that starts the displayed week. */
  weekStart: number;
}

/* ------------------------------- Week range ------------------------------- */

/** Monday of the week `weekOffset` weeks before the current one. */
function getWeekStart(now: number, weekOffset: number): Date {
  const monday = new Date(now);
  monday.setHours(0, 0, 0, 0);
  const daysSinceMonday = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - daysSinceMonday - weekOffset * 7);
  return monday;
}

/** The current week ends now; past weeks use their full Monday–Sunday range. */
function getWeekRange(
  monday: Date,
  weekOffset: number,
  now: number,
): { from: number; to: number } {
  const from = monday.getTime();

  if (weekOffset === 0) {
    return { from, to: now };
  }

  const nextMonday = new Date(monday);
  nextMonday.setDate(nextMonday.getDate() + 7);
  return { from, to: nextMonday.getTime() };
}

/* ------------------------------ Aggregation ------------------------------- */

/** Completed session focus time, excluding pauses. */
function getFocusMs(session: Session): number {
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

function getDayIndex(startedAt: number, monday: Date): number | null {
  const day = new Date(startedAt);
  day.setHours(0, 0, 0, 0);

  // Rounding keeps the index correct across daylight-saving transitions.
  const index = Math.round((day.getTime() - monday.getTime()) / DAY_MS);
  return index >= 0 && index < WEEK_LABELS.length ? index : null;
}

function getHoursByDay(sessions: Session[], monday: Date): number[] {
  const hours = WEEK_LABELS.map(() => 0);

  for (const session of sessions) {
    const dayIndex = getDayIndex(session.startedAt, monday);
    if (dayIndex === null) {
      continue;
    }
    hours[dayIndex] += getFocusMs(session) / HOUR_MS;
  }

  return hours.map((value) => Math.round(value * 100) / 100);
}

function getAverageHours(hours: number[]): number {
  const activeDays = hours.filter((value) => value > 0);
  if (activeDays.length === 0) {
    return 0;
  }

  const totalHours = hours.reduce((sum, value) => sum + value, 0);
  return Math.round((totalHours / activeDays.length) * 100) / 100;
}

function getBestDay(
  hours: number[],
  monday: Date,
): WeeklyDayStatistic | null {
  let bestIndex = -1;

  for (let index = 0; index < hours.length; index += 1) {
    if (hours[index] > 0 && (bestIndex === -1 || hours[index] > hours[bestIndex])) {
      bestIndex = index;
    }
  }

  if (bestIndex === -1) {
    return null;
  }

  const bestDate = new Date(monday);
  bestDate.setDate(bestDate.getDate() + bestIndex);
  return {
    index: bestIndex,
    timestamp: bestDate.getTime(),
    hours: hours[bestIndex],
  };
}

function getWeeklyStatistic(
  sessions: Session[],
  monday: Date,
): WeeklyStatisticData {
  const hours = getHoursByDay(sessions, monday);

  return {
    labels: [...WEEK_LABELS],
    hours,
    averageHours: getAverageHours(hours),
    bestDay: getBestDay(hours, monday),
    weekStart: monday.getTime(),
  };
}

/* ---------------------------------- Hook ---------------------------------- */

/**
 * Loads one week of sessions per page. Page `0` is the current week and each
 * next page moves one week into the past.
 */
export function useWeeklyStatistic(weekOffset = 0) {
  const [now] = useState(() => Date.now());
  const monday = useMemo(() => getWeekStart(now, weekOffset), [now, weekOffset]);
  const range = useMemo(
    () => getWeekRange(monday, weekOffset, now),
    [monday, now, weekOffset],
  );

  const { data, isLoading, error } = useSessions({ meta: { range } });
  const statistic = useMemo(
    () => getWeeklyStatistic(data?.items ?? [], monday),
    [data, monday],
  );

  return {
    ...statistic,
    isLoading,
    error,
  };
}
