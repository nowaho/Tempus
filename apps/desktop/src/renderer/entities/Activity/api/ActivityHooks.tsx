import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  ActivityListQuery,
  ActivitySortField,
  CreateActivityDto,
  SortRule,
  UpdateActivityDto,
} from "shared/types";
import { sessionKeys } from "@/entities/Session";
import { activityKeys } from "./activityKeys";
import { activityApi } from "./activityApi";

export const DEFAULT_ACTIVITY_SORT: SortRule<ActivitySortField>[] = [
  { field: "plannedMinutes", direction: "desc" },
];

export function useActivities(query?: ActivityListQuery) {
  // The hook owns the default order, so callers can omit `sort` entirely.
  const resolvedQuery: ActivityListQuery = {
    ...query,
    meta: {
      ...query?.meta,
      page: query?.meta?.page ?? 0,
      perPage: query?.meta?.perPage ?? 15,
      sort: query?.meta?.sort ?? DEFAULT_ACTIVITY_SORT,
    },
  };

  return useQuery({
    queryKey: activityKeys.lists(resolvedQuery),
    queryFn: () => activityApi.getAll(resolvedQuery),
    placeholderData: (previousData) => previousData,
  });
}

export function useActivitiesDetail(id: string) {
  return useQuery({
    queryKey: activityKeys.detail(id),
    queryFn: () => activityApi.getById(id),
    enabled: Boolean(id),
  });
}

export function useActivityCreate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dto: CreateActivityDto) => activityApi.create(dto),
    onSuccess: (created) => {
      queryClient.setQueryData(activityKeys.detail(created.id), created);
      queryClient.invalidateQueries({
        queryKey: activityKeys.all,
      });
    },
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
      queryClient.invalidateQueries({
        queryKey: sessionKeys.all,
      });
    },
  });
}

export function useActivityUpdate() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      dto,
    }: {
      id: string;
      dto: UpdateActivityDto;
    }) => activityApi.update(id, dto),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({
        queryKey: activityKeys.all,
      });
      queryClient.invalidateQueries({
        queryKey: activityKeys.detail(id),
      });
      queryClient.invalidateQueries({
        queryKey: sessionKeys.all,
      });
    },
  });
}
