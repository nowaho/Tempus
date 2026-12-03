import { useQuery } from "@tanstack/react-query";
import { activityApi } from "./activityApi";
import { activityKeys } from "./activityKeys";

export function useActivities(page = 1) {
  return useQuery({
    queryKey: activityKeys.lists(page),
    queryFn: () => activityApi.getAll(page),
  });
}