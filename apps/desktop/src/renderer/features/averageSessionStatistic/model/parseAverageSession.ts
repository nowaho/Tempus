import type { Session } from "@/entities/Session";
import {
  getFocusIntervalsMs,
  getSessionFocusIntervals,
  type PeriodRange,
} from "@/entities/Statistic";
import type { AverageSessionResult } from "./types";

function getMedian(sortedDurations: readonly number[]): number {
  if (sortedDurations.length === 0) return 0;

  const middle = Math.floor(sortedDurations.length / 2);
  if (sortedDurations.length % 2 === 1) {
    return sortedDurations[middle];
  }

  return (sortedDurations[middle - 1] + sortedDurations[middle]) / 2;
}

/**
 * Average, median and longest completed-session duration inside `range`.
 * Durations use focus time clipped to the period (pauses excluded), so
 * boundary sessions contribute only the time that belongs to the period.
 */
export function parseAverageSession(
  sessions: readonly Session[],
  range: PeriodRange,
): AverageSessionResult {
  const durations: number[] = [];
  let longestSession: AverageSessionResult["longestSession"] = null;

  for (const session of sessions) {
    const durationMs = getFocusIntervalsMs(
      getSessionFocusIntervals(session, range),
    );
    if (durationMs <= 0) continue;

    durations.push(durationMs);

    if (!longestSession || durationMs > longestSession.durationMs) {
      longestSession = {
        durationMs,
        activityName: session.activity?.name ?? "No activity",
        activityColor: session.activity?.color,
      };
    }
  }

  if (durations.length === 0) {
    return {
      averageMs: 0,
      medianMs: 0,
      sessionCount: 0,
      longestSession: null,
    };
  }

  const totalMs = durations.reduce((sum, duration) => sum + duration, 0);
  const sortedDurations = [...durations].sort((left, right) => left - right);

  return {
    averageMs: totalMs / durations.length,
    medianMs: getMedian(sortedDurations),
    sessionCount: durations.length,
    longestSession,
  };
}
