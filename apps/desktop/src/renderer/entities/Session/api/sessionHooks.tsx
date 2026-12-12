import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  CreateSessionDto,
  SessionListQuery,
  SessionSortField,
  SortRule,
  UpdateSessionDto,
} from "shared/types";
import type { Session } from "../types";
import { sessionApi } from "./sessionApi";
import { sessionKeys } from "./sessionKeys";

export const DEFAULT_SESSION_SORT: SortRule<SessionSortField>[] = [
  { field: "startedAt", direction: "desc" },
];

export function useSessions(query?: SessionListQuery) {
  // The hook owns the default order, so callers can omit `sort` entirely.
  const resolvedQuery: SessionListQuery = {
    ...query,
    meta: {
      ...query?.meta,
      sort: query?.meta?.sort ?? DEFAULT_SESSION_SORT,
    },
  };

  return useQuery({
    queryKey: sessionKeys.lists(resolvedQuery),
    queryFn: () => sessionApi.getAll(resolvedQuery),
  });
}

export function useActiveSessions() {
  return useQuery({
    queryKey: sessionKeys.active(),
    queryFn: () => sessionApi.getActive(),
  });
}

export function useSessionDetail(id: string) {
  return useQuery({
    queryKey: sessionKeys.detail(id),
    queryFn: () => sessionApi.getById(id),
    enabled: Boolean(id),
  });
}

/**
 * Hook for creating a new session
 */
export function useSessionCreate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateSessionDto) => sessionApi.create(data),
    onSuccess: (created) => {
      // Completed records belong to history, not to the active session list.
      if (created.endedAt === null) {
        queryClient.setQueryData<Session[]>(
          sessionKeys.active(),
          (sessions = []) =>
            sessions.some((session) => session.id === created.id)
              ? sessions
              : [...sessions, created],
        );
      }
      queryClient.setQueryData(sessionKeys.detail(created.id), created);
      queryClient.invalidateQueries({
        queryKey: sessionKeys.all,
      });
    },
  });
}

/**
 * Hook for updating an existing session
 */
export function useSessionUpdate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateSessionDto;
    }) => sessionApi.update(id, data),
    onSuccess: (updated, { id }) => {
      if (updated) {
        queryClient.setQueryData<Session[]>(
          sessionKeys.active(),
          (sessions) =>
            sessions?.map((session) =>
              session.id === id ? updated : session,
            ),
        );
        queryClient.setQueryData(sessionKeys.detail(id), updated);
      }
      queryClient.invalidateQueries({
        queryKey: sessionKeys.all,
      });
    },
  });
}

/**
 * Hook for endSession an existing session
 */
export function useSessionEnd() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      sessionApi.update(id, { endedAt: Date.now() }),

    onSuccess: (updated, id) => {
      queryClient.setQueryData<Session[]>(
        sessionKeys.active(),
        (sessions) => sessions?.filter((session) => session.id !== id),
      );
      if (updated) {
        queryClient.setQueryData(sessionKeys.detail(id), updated);
      }
      queryClient.invalidateQueries({ queryKey: sessionKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: sessionKeys.all });
    },
  });
}

/**
 * Hook for deleting a session
 */
export function useSessionDelete() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => sessionApi.delete(id),
    onSuccess: (_deleted, id) => {
      queryClient.setQueryData<Session[]>(
        sessionKeys.active(),
        (sessions) => sessions?.filter((session) => session.id !== id),
      );
      queryClient.removeQueries({ queryKey: sessionKeys.detail(id) });
      queryClient.invalidateQueries({
        queryKey: sessionKeys.all,
      });
    },
  });
}
