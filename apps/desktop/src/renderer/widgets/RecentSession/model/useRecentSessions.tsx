
import { type SessionTableProps } from "@/entities/Session";
import { useSessions } from "@/entities/Session/api";

export function useRecentSessions(
  version: NonNullable<SessionTableProps["version"]>,
  page = 1,
) {
  const { data, isLoading, error } = useSessions(page);
  // page size will always 15, cuz answer from the server with pagination 15 records

  const sessions = data?.items ?? [];
  const total = data?.pages.total ?? 0
  const isNext =
    data?.pages?.totalPages != null && page < data.pages.totalPages;

  console.log("is next: " + isNext);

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
