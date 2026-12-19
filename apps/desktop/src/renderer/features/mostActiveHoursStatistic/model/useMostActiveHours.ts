import { useMemo } from "react";
import { useSessions } from "@/entities/Session";
import type { PeriodRange } from "@/entities/Statistic";
import { parseMostActiveHours } from "./parseMostActiveHours";
import type { MostActiveHoursResult } from "./types";

export interface UseMostActiveHoursResult extends MostActiveHoursResult {
  isLoading: boolean;
  error: Error | null;
}

/**
 * Loads completed sessions overlapping `range` and aggregates focus time by
 * local hour of day.
 */
export function useMostActiveHours(
  range: PeriodRange,
): UseMostActiveHoursResult {
  const { data, isLoading, error } = useSessions({
    meta: { range: { from: range.from, to: range.to } },
  });

  const statistic = useMemo(
    () => parseMostActiveHours(data?.items ?? [], range),
    [data, range],
  );

  return {
    ...statistic,
    isLoading,
    error,
  };
}
