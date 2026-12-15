import { useMemo } from "react";
import { useSessions } from "@/entities/Session/@x/statistic";
import { aggregateSessionsByDay } from "./aggregateSessions";

/** Focus time aggregated for one local day. */
export interface DayStatistic {
  /** Local midnight of the day (epoch ms). */
  timestamp: number;
  /** Completed focus time inside the day, pauses excluded. */
  focusMs: number;
}

export interface UseStatisticOptions {
  /** Inclusive start of the queried range (epoch ms). */
  from: number;
  /** Exclusive end of the queried range (epoch ms). */
  to: number;
  /** Local midnights of the buckets to fill, ascending. */
  days: readonly number[];
}

export interface UseStatisticResult {
  /** Focus time per requested day, in the same order as `days`. */
  days: DayStatistic[];
  isLoading: boolean;
  error: Error | null;
}

/**
 * Read model for focus statistics: loads sessions overlapping the range and
 * aggregates them into local-day buckets, excluding pauses from the exact day
 * they happened on.
 */
export function useStatistic({
  from,
  to,
  days: dayStarts,
}: UseStatisticOptions): UseStatisticResult {
  const { data, isLoading, error } = useSessions({
    meta: { range: { from, to } },
  });

  const days = useMemo<DayStatistic[]>(() => {
    const focusByDay = aggregateSessionsByDay(data?.items ?? [], dayStarts);
    return dayStarts.map((timestamp, index) => ({
      timestamp,
      focusMs: focusByDay[index] ?? 0,
    }));
  }, [data, dayStarts]);

  return { days, isLoading, error };
}
