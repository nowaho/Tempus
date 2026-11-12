import type { Session } from "@ren/entities/Session";

const toSeconds = (milliseconds: number) =>
  Math.max(0, Math.floor(milliseconds / 1000));

export function getSessionTiming(session: Session | null, now: number) {
  if (!session) return { seconds: 0, pausedDuration: 0 };

  const { startedAt, endedAt, pausedAt, pausedDuration } = session;
  const focusEndsAt = endedAt ?? pausedAt ?? now;
  const currentPause =
    pausedAt === null ? 0 : Math.max(0, (endedAt ?? now) - pausedAt);

  return {
    seconds: toSeconds(focusEndsAt - startedAt - pausedDuration),
    pausedDuration: toSeconds(pausedDuration + currentPause),
  };
}
