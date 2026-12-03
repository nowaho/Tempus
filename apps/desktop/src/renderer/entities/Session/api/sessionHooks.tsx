import { useQuery } from "@tanstack/react-query";
import { sessionApi } from "./sessionApi";
import { sessionKeys } from "./sessionKeys";

export function useSessions(page = 1) {
  return useQuery({
    queryKey: sessionKeys.lists(page),
    queryFn: () => sessionApi.getAll(page),
  });
}

export function useSessionDetail(id: string) {
  return useQuery({
    queryKey: sessionKeys.detail(id),
    queryFn: () => sessionApi.getById(id),
    enabled: Boolean(id),
  });
}