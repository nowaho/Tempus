import { useMemo, useState } from "react";
import {
  getLocalDayStarts,
  useStatistic,
  type DayStatistic,
} from "@/entities/Statistic";

const WEEK_LABELS = ["M", "T", "W", "T", "F", "S", "S"];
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

/* ------------------------------ Presentation ------------------------------ */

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
  dayStarts: number[],
): WeeklyDayStatistic | null {
  let bestIndex = -1;

  for (let index = 0; index < hours.length; index += 1) {
    if (
      hours[index] > 0 &&
      (bestIndex === -1 || hours[index] > hours[bestIndex])
    ) {
      bestIndex = index;
    }
  }

  if (bestIndex === -1) {
    return null;
  }

  return {
    index: bestIndex,
    timestamp: dayStarts[bestIndex],
    hours: hours[bestIndex],
  };
}

function getWeeklyStatistic(
  days: readonly DayStatistic[],
  dayStarts: number[],
): WeeklyStatisticData {
  const hours = days.map(
    (day) => Math.round((day.focusMs / HOUR_MS) * 100) / 100,
  );

  return {
    labels: [...WEEK_LABELS],
    hours,
    averageHours: getAverageHours(hours),
    bestDay: getBestDay(hours, dayStarts),
    weekStart: dayStarts[0],
  };
}

/* ---------------------------------- Hook ---------------------------------- */

/**
 * Loads one week of sessions per page. Page `0` is the current week and each
 * next page moves one week into the past.
 */
export function useWeeklyStatistic(weekOffset = 0) {
  const [now] = useState(() => Date.now());
  const { from, to, dayStarts } = useMemo(() => {
    const monday = getWeekStart(now, weekOffset);
    return {
      ...getWeekRange(monday, weekOffset, now),
      dayStarts: getLocalDayStarts(monday.getTime(), WEEK_LABELS.length),
    };
  }, [now, weekOffset]);

  const { days, isLoading, error } = useStatistic({
    from,
    to,
    days: dayStarts,
  });

  const statistic = useMemo(
    () => getWeeklyStatistic(days, dayStarts),
    [days, dayStarts],
  );

  return {
    ...statistic,
    isLoading,
    error,
  };
}
