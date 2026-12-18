import {
  getIntervalOverlapMs,
  type Session,
} from "@/entities/Session/@x/statistic";
import { getDayEnd } from "./days";
import { getSessionFocusIntervals } from "./focusIntervals";

/**
 * Sums the focus time of all sessions into the requested local-day buckets.
 * Sessions are split across the days they overlap and pauses are subtracted
 * from the exact days they happened on. Returns milliseconds per bucket, in
 * the same order as `dayStarts`.
 */
export function aggregateSessionsByDay(
  sessions: readonly Session[],
  dayStarts: readonly number[],
): number[] {
  const totalMs = dayStarts.map(() => 0);
  if (dayStarts.length === 0) return totalMs;

  const range = {
    from: dayStarts[0],
    to: getDayEnd(dayStarts, dayStarts.length - 1),
  };

  for (const session of sessions) {
    const focusIntervals = getSessionFocusIntervals(session, range);
    if (focusIntervals.length === 0) continue;

    dayStarts.forEach((dayStart, index) => {
      const dayEnd = getDayEnd(dayStarts, index);
      for (const interval of focusIntervals) {
        totalMs[index] += getIntervalOverlapMs(
          dayStart,
          dayEnd,
          interval.start,
          interval.end,
        );
      }
    });
  }

  return totalMs;
}
