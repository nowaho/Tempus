import type { PeriodRange } from "@/entities/Statistic";
import {
  useActivityDistribution,
  type ActivityAndTime,
} from "@/features/statistic/activityDistribution";
import {
  useActivityStatistic,
  type ActivityStatisticItem,
} from "@/features/statistic/activityStatistic";

export type ActivityPeriodRange = PeriodRange;

export interface UseActivityPeriodStatisticResult {
  items: ActivityStatisticItem[];
  activitiesAndTime: ActivityAndTime[];
  totalTimeActivity: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Composes both activity statistics features for one period. Each feature
 * loads and parses its own data; React Query deduplicates identical queries.
 */
export function useActivityPeriodStatistic(
  range: ActivityPeriodRange,
): UseActivityPeriodStatisticResult {
  const statistic = useActivityStatistic(range);
  const distribution = useActivityDistribution(range);

  return {
    items: statistic.items,
    activitiesAndTime: distribution.items,
    totalTimeActivity: distribution.totalTimeActivity,
    isLoading: statistic.isLoading || distribution.isLoading,
    error: statistic.error ?? distribution.error ?? null,
  };
}
