import type { Session } from "../types";

export interface TimeInterval {
  start: number;
  end: number;
}

export type SessionPause = Session["pauses"][number];

/** Length of the intersection of two half-open intervals. */
export function getIntervalOverlapMs(
  leftStart: number,
  leftEnd: number,
  rightStart: number,
  rightEnd: number,
): number {
  return Math.max(
    0,
    Math.min(leftEnd, rightEnd) - Math.max(leftStart, rightStart),
  );
}

/** Currently running pause of the session, or `null` when not paused. */
export function getOpenSessionPause(session: Session): SessionPause | null {
  return session.pauses.find((pause) => pause.endedAt === null) ?? null;
}

/** Whether the session currently has an open pause. */
export function isSessionPaused(session: Session): boolean {
  return getOpenSessionPause(session) !== null;
}

/**
 * Pause intervals of a completed session, clipped to the session bounds.
 * Pauses without an end (the session was stopped while paused) end with the
 * session.
 */
export function getSessionPauseIntervals(session: Session): TimeInterval[] {
  if (session.endedAt === null) return [];

  const { startedAt, endedAt } = session;

  return session.pauses
    .map((pause) => ({
      start: Math.max(startedAt, pause.startedAt),
      end: Math.min(endedAt, pause.endedAt ?? endedAt),
    }))
    .filter((interval) => interval.end > interval.start);
}

/**
 * Time the session spent on pause up to `until` (defaults to now). Used both
 * for the live pause counter and for excluding pauses from focus time: pass
 * the focus end so an active pause contributes nothing.
 */
export function getSessionPausedMs(
  session: Session,
  until = Date.now(),
): number {
  const upperBound =
    session.endedAt === null ? until : Math.min(until, session.endedAt);

  return session.pauses.reduce(
    (total, pause) =>
      total +
      getIntervalOverlapMs(
        session.startedAt,
        upperBound,
        pause.startedAt,
        pause.endedAt ?? upperBound,
      ),
    0,
  );
}
