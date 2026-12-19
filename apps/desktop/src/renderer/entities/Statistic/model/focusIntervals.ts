import {
  getSessionPauseIntervals,
  type Session,
} from "@/entities/Session/@x/statistic";

/** Half-open time range: `from` inclusive, `to` exclusive (epoch ms). */
export interface PeriodRange {
  from: number;
  to: number;
}

/** Half-open interval of actual focus time. */
export interface FocusInterval {
  start: number;
  end: number;
}

/**
 * Focused intervals of a completed session inside `range`: the session split
 * around its pauses and clipped to the period. Active sessions contribute no
 * focus time yet.
 */
export function getSessionFocusIntervals(
  session: Session,
  range: PeriodRange,
): FocusInterval[] {
  if (session.endedAt === null) return [];

  const periodStart = Math.max(session.startedAt, range.from);
  const periodEnd = Math.min(session.endedAt, range.to);
  if (periodEnd <= periodStart) return [];

  const pauses = getSessionPauseIntervals(session)
    .map((pause) => ({
      start: Math.max(periodStart, pause.start),
      end: Math.min(periodEnd, pause.end),
    }))
    .filter((pause) => pause.end > pause.start)
    .sort((left, right) => left.start - right.start);

  const intervals: FocusInterval[] = [];
  let cursor = periodStart;

  for (const pause of pauses) {
    if (pause.start > cursor) {
      intervals.push({ start: cursor, end: pause.start });
    }
    cursor = Math.max(cursor, pause.end);
    if (cursor >= periodEnd) break;
  }

  if (cursor < periodEnd) {
    intervals.push({ start: cursor, end: periodEnd });
  }

  return intervals;
}

/** Total length of focused intervals in milliseconds. */
export function getFocusIntervalsMs(
  intervals: readonly FocusInterval[],
): number {
  return intervals.reduce(
    (total, interval) => total + Math.max(0, interval.end - interval.start),
    0,
  );
}

/**
 * Paused milliseconds of a completed session inside `range`, clipped to both
 * the session bounds and the period.
 */
export function getSessionPausedMsInRange(
  session: Session,
  range: PeriodRange,
): number {
  if (session.endedAt === null) return 0;

  const periodStart = Math.max(session.startedAt, range.from);
  const periodEnd = Math.min(session.endedAt, range.to);
  if (periodEnd <= periodStart) return 0;

  return getSessionPauseIntervals(session).reduce(
    (total, pause) =>
      total +
      Math.max(
        0,
        Math.min(periodEnd, pause.end) - Math.max(periodStart, pause.start),
      ),
    0,
  );
}
