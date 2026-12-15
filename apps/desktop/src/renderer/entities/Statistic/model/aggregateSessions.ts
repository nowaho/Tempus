import {
  getIntervalOverlapMs,
  getSessionPauseIntervals,
  type Session,
} from "@/entities/Session/@x/statistic";
import { getDayEnd } from "./days";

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

  const dayEnds = dayStarts.map((_, index) => getDayEnd(dayStarts, index));

  for (const session of sessions) {
    if (session.endedAt === null) continue;

    const sessionStart = session.startedAt;
    const sessionEnd = session.endedAt;
    if (sessionEnd <= sessionStart) continue;

    const pauses = getSessionPauseIntervals(session);

    dayStarts.forEach((dayStart, index) => {
      const dayEnd = dayEnds[index];
      const focused = getIntervalOverlapMs(
        dayStart,
        dayEnd,
        sessionStart,
        sessionEnd,
      );
      if (focused <= 0) return;

      const paused = pauses.reduce(
        (total, pause) =>
          total + getIntervalOverlapMs(dayStart, dayEnd, pause.start, pause.end),
        0,
      );

      totalMs[index] += Math.max(0, focused - paused);
    });
  }

  return totalMs;
}
