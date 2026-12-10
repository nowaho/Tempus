
import { type SessionTableProps } from "@/entities/Session";
import { useSessions } from "@/entities/Session/api";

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
      ? sessions.slice(0, 5)
      : sessions;



  return {
    visibleSessions,
    showSeeMore:
      version === "short" && total > 5,
    isLoading,
    isNext,
    error,
  };
}
