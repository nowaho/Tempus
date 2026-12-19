import type { Session } from "@/entities/Session";
import {
  getFocusIntervalsMs,
  getSessionFocusIntervals,
  type PeriodRange,
} from "@/entities/Statistic";
import type { FocusIndexResult } from "./types";

const LONG_SESSION_MS = 30 * 60 * 1000;
const LONG_SESSION_WEIGHT = 0.6;
const LONG_FOCUS_WEIGHT = 0.4;

/**
 * Focus index from 0 to 100: 60% of it comes from the share of sessions
 * longer than 30 minutes, 40% from the share of total focus time spent in
 * those sessions. Session durations are clipped to `range` and pauses are
 * excluded, matching the other statistic cards.
 */
export function parseFocusIndex(
  sessions: readonly Session[],
  range: PeriodRange,
): FocusIndexResult {
  let sessionCount = 0;
  let longSessionCount = 0;
  let totalFocusMs = 0;
  let longFocusMs = 0;

  for (const session of sessions) {
    const durationMs = getFocusIntervalsMs(
      getSessionFocusIntervals(session, range),
    );
    if (durationMs <= 0) continue;

    sessionCount += 1;
    totalFocusMs += durationMs;

    if (durationMs > LONG_SESSION_MS) {
      longSessionCount += 1;
      longFocusMs += durationMs;
    }
  }

  if (sessionCount === 0) {
    return {
      index: 0,
      longSessionShare: 0,
      sessionCount: 0,
      longSessionCount: 0,
    };
  }

  const longSessionShare = longSessionCount / sessionCount;
  const longFocusShare = totalFocusMs > 0 ? longFocusMs / totalFocusMs : 0;
  const index = Math.round(
    (longSessionShare * LONG_SESSION_WEIGHT +
      longFocusShare * LONG_FOCUS_WEIGHT) *
      100,
  );

  return {
    index,
    longSessionShare: Math.round(longSessionShare * 100),
    sessionCount,
    longSessionCount,
  };
}
