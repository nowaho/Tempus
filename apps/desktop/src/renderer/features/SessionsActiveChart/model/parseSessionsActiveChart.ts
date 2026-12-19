import { addDays, addHours, differenceInCalendarDays, format } from "date-fns";
import type { Session } from "@/entities/Session";
import {
  getFocusIntervalsMs,
  getSessionFocusIntervals,
  getSessionPausedMsInRange,
  type PeriodRange,
} from "@/entities/Statistic";
import type { SessionsActiveChartItem } from "./types";

const HOUR_MS = 60 * 60 * 1000;
const MAX_DAY_SPAN = 30;

interface ChartBucket {
  label: string;
  from: number;
  to: number;
}

/** Builds hour buckets: one point per hour inside a single-day range. */
function getHourBuckets(range: PeriodRange): ChartBucket[] {
  const buckets: ChartBucket[] = [];
  let cursor = range.from;

  while (cursor < range.to) {
    const next = Math.min(
      addHours(new Date(cursor), 1).getTime(),
      range.to,
    );
    buckets.push({
      label: format(new Date(cursor), "HH:mm"),
      from: cursor,
      to: next,
    });
    cursor = next;
  }

  return buckets;
}

/** Builds day buckets: one point per calendar day for ranges up to a month. */
function getDayBuckets(range: PeriodRange): ChartBucket[] {
  const buckets: ChartBucket[] = [];
  let cursor = range.from;

  while (cursor < range.to) {
    const next = Math.min(addDays(new Date(cursor), 1).getTime(), range.to);
    buckets.push({
      label: format(new Date(cursor), "EEE d"),
      from: cursor,
      to: next,
    });
    cursor = next;
  }

  return buckets;
}

/** Builds week buckets: one point per 7 calendar days for multi-month ranges. */
function getWeekBuckets(range: PeriodRange): ChartBucket[] {
  const buckets: ChartBucket[] = [];
  let cursor = range.from;

  while (cursor < range.to) {
    const next = Math.min(addDays(new Date(cursor), 7).getTime(), range.to);
    buckets.push({
      label: `Week ${buckets.length + 1}`,
      from: cursor,
      to: next,
    });
    cursor = next;
  }

  return buckets;
}

function getBuckets(range: PeriodRange): ChartBucket[] {
  const days = differenceInCalendarDays(
    new Date(range.to),
    new Date(range.from),
  );

  if (days <= 1) return getHourBuckets(range);
  if (days <= MAX_DAY_SPAN) return getDayBuckets(range);
  return getWeekBuckets(range);
}

/**
 * Builds session-activity points for `range`: focus time (completed sessions,
 * pauses excluded, clipped to the period) and paused minutes per bucket.
 * Bucket granularity adapts to the period: hours for one day, days for up to
 * a month, weeks for longer ranges.
 */
export function parseSessionsActiveChart(
  sessions: readonly Session[],
  range: PeriodRange,
): SessionsActiveChartItem[] {
  return getBuckets(range).map((bucket) => {
    let focusMs = 0;
    let pausedMs = 0;

    for (const session of sessions) {
      focusMs += getFocusIntervalsMs(
        getSessionFocusIntervals(session, bucket),
      );
      pausedMs += getSessionPausedMsInRange(session, bucket);
    }

    return {
      label: bucket.label,
      hours: Math.round((focusMs / HOUR_MS) * 100) / 100,
      pauseMinutes: Math.floor(pausedMs / 60_000),
    };
  });
}
