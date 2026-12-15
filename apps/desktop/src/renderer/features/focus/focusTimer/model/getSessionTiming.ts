import {
  getOpenSessionPause,
  getSessionPausedMs,
  type Session,
} from "@/entities/Session";

const toSeconds = (milliseconds: number) =>
  Math.max(0, Math.floor(milliseconds / 1000));

export function getSessionTiming(session: Session | null, now: number) {
  if (!session) return { seconds: 0, pausedDuration: 0 };

  const { startedAt, endedAt } = session;
  const openPause = getOpenSessionPause(session);
  const focusEndsAt = endedAt ?? openPause?.startedAt ?? now;

  return {
    seconds: toSeconds(
      focusEndsAt - startedAt - getSessionPausedMs(session, focusEndsAt),
    ),
    pausedDuration: toSeconds(getSessionPausedMs(session, now)),
  };
}
