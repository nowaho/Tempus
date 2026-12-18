import { useSessions } from "@/entities/Session/api";
import { getDayBounds } from "./timeline";

/**
 * Loads every session that overlaps the local day containing `now`.
 * The API treats `to` as exclusive and keeps sessions that are still running,
 * so active sessions started earlier are included as well.
 */
export function useTimelineSessions(now: number) {
  const { dayStart, dayEnd } = getDayBounds(now);
  const { data, isLoading, error } = useSessions({
    meta: {
      range: { from: dayStart, to: dayEnd },
    },
  });

  return {
    sessions: data?.items ?? [],
    isLoading,
    error,
  };
}
