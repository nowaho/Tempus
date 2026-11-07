import type { Session } from "@ren/entities/Session";

const toSeconds = (milliseconds: number) =>
  Math.max(0, Math.floor(milliseconds / 1000));

export function getSessionTiming(session: Session | null, now: number) {
  if (!session) return { seconds: 0, pausedDuration: 0 };

  const focusEndsAt = session.endedAt ?? session.pausedAt ?? now;
  const currentPause =
    session.pausedAt === null
      ? 0
      : Math.max(0, (session.endedAt ?? now) - session.pausedAt);

  return {
    seconds: toSeconds(
      focusEndsAt - session.startedAt - session.pausedDuration,
    ),
    pausedDuration: toSeconds(session.pausedDuration + currentPause),
  };
}
