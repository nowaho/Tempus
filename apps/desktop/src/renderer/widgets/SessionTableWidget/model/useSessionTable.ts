import type { SessionSortField, SortRule } from "shared/types";
import { type SessionTableProps } from "@/entities/Session";
import { DEFAULT_SESSION_SORT, useSessions } from "@/entities/Session/api";
import { DEFAULT_SESSION_SORT_STATE } from "./sessionSort";

const SHOW_LAST = 5;

const SHORT_VARIANT_SORT: SortRule<SessionSortField>[] = [
  { field: "startedAt", direction: "desc" },
];

export function useSessionTable(
  variant: NonNullable<SessionTableProps["variant"]>,
  page = 1,
  sort: SortRule<SessionSortField>[] = DEFAULT_SESSION_SORT,
) {
  const { data, isLoading, error } = useSessions({
    meta: {
      page,
      sort: variant === "short" ? SHORT_VARIANT_SORT : sort,
    },
  });

  const sessions = data?.items ?? [];
  const total = data?.meta.total ?? 0;
  const isNext =
    data?.meta.totalPages != null && page < data.meta.totalPages;

  const visibleSessions =
    variant === "short" ? sessions.slice(0, SHOW_LAST) : sessions;

  return {
    visibleSessions,
    showSeeMore: variant === "short" && total > SHOW_LAST,
    isLoading,
    isNext,
    error,
  };
}

export { DEFAULT_SESSION_SORT_STATE };
