
import { type SessionTableProps } from "@/entities/Session";
import { useSessions } from "@/entities/Session/api";

const SHOW_LAST = 5

export function useRecentSessions(
  version: NonNullable<SessionTableProps["version"]>,
  page = 1,
) {
  const { data, isLoading, error } = useSessions({ meta: { page } });

  const sessions = data?.items ?? [];
  const total = data?.meta.total ?? 0;
  const isNext =
    data?.meta.totalPages != null && page < data.meta.totalPages;

  const visibleSessions =
    version === "short"
      ? sessions.slice(0, SHOW_LAST)
      : sessions;



  return {
    visibleSessions,
    showSeeMore:
      version === "short" && total > SHOW_LAST,
    isLoading,
    isNext,
    error,
  };
}
