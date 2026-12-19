import { useMemo } from "react";
import { useActivities } from "@/entities/Activity";
import { useSessions } from "@/entities/Session";
import type { PeriodRange } from "@/entities/Statistic";
import { parseActivityStatistic } from "./parseActivityStatistic";
import type { ActivityStatisticItem } from "./types";

export interface UseActivityStatisticResult {
  items: ActivityStatisticItem[];
  isLoading: boolean;
  error: Error | null;
}

/**
 * Loads activities and completed sessions overlapping `range`, then exposes
 * per-activity focus time for the period.
 */
export function useActivityStatistic(
  range: PeriodRange,
): UseActivityStatisticResult {
  const {
    data: activitiesData,
    isLoading: isActivitiesLoading,
    error: activitiesError,
  } = useActivities();
  const {
    data: sessionsData,
    isLoading: isSessionsLoading,
    error: sessionsError,
  } = useSessions({
    meta: { range: { from: range.from, to: range.to } },
  });

  const items = useMemo(
    () =>
      parseActivityStatistic(
        sessionsData?.items ?? [],
        activitiesData?.items ?? [],
        range,
      ),
    [activitiesData, sessionsData, range],
  );

  return {
    items,
    isLoading: isActivitiesLoading || isSessionsLoading,
    error: activitiesError ?? sessionsError ?? null,
  };
}
