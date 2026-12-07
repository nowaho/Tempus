import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { activityKeys } from "./activityKeys";
import { activityApi } from "./activityApi";

export function useActivities(page = 1) {
  return useQuery({
    queryKey: activityKeys.lists(page),
    queryFn: () => activityApi.getAll(page),
  });
}

export function useActivitiesDetail(id: string) {
  return useQuery({
    queryKey: activityKeys.detail(id),
    queryFn: () => activityApi.getById(id),
    enabled: Boolean(id),
  });
}

export function useActivitiesDelete() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => activityApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: activityKeys.all,
      });
    },
  });
}