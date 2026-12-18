import { useMemo } from "react";
import { useActivities } from "@/entities/Activity";
import { useSessions } from "@/entities/Session";
import type { PeriodRange } from "@/entities/Statistic";
import { parseActivityDistribution } from "./parseActivityDistribution";
import type { ActivityAndTime } from "./types";

export interface UseActivityDistributionResult {
  items: ActivityAndTime[];
  /** Total activity time in minutes. */
  totalTimeActivity: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Loads activities and completed sessions overlapping `range`, then exposes
 * focus time per activity as chart slices.
 */
export function useActivityDistribution(
  range: PeriodRange,
): UseActivityDistributionResult {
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
      parseActivityDistribution(
        sessionsData?.items ?? [],
        activitiesData?.items ?? [],
        range,
      ),
    [activitiesData, sessionsData, range],
  );

  const totalTimeActivity = useMemo(
    () => items.reduce((sum, item) => sum + item.time, 0),
    [items],
  );

  return {
    items,
    totalTimeActivity,
    isLoading: isActivitiesLoading || isSessionsLoading,
    error: activitiesError ?? sessionsError ?? null,
  };
}
