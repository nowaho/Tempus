import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { sessionApi } from "./sessionApi";
import { sessionKeys } from "./sessionKeys";
import type { CreateSessionDto, UpdateSessionDto } from "shared/types";

export function useSessions(page = 1) {
  return useQuery({
    queryKey: sessionKeys.lists(page),
    queryFn: () => sessionApi.getAll(page),
  });
}

export function useActiveSessions() {
  return useQuery({
    queryKey: sessionKeys.lists(0),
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
    mutationFn: (data: CreateSessionDto) =>
      sessionApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: sessionKeys.all,
      });
      queryClient.invalidateQueries({
        queryKey: sessionKeys.lists(0)
      })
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
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({
        queryKey: sessionKeys.detail(id),
      });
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
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) =>
      sessionApi.update(id, { endedAt: Date.now() }),

    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: sessionKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: sessionKeys.all })
    },
  })
}

/**
 * Hook for deleting a session
 */
export function useSessionDelete() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => sessionApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: sessionKeys.all,
      });
    },
  });
}