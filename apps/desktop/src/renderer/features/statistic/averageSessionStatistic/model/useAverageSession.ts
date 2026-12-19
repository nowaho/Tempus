import { useMemo } from "react";
import { useSessions } from "@/entities/Session";
import type { PeriodRange } from "@/entities/Statistic";
import { parseAverageSession } from "./parseAverageSession";
import type { AverageSessionResult } from "./types";

export interface UseAverageSessionResult extends AverageSessionResult {
  isLoading: boolean;
  error: Error | null;
}

/**
 * Loads completed sessions overlapping `range` and exposes average, median
 * and longest session durations for the period.
 */
export function useAverageSession(
  range: PeriodRange,
): UseAverageSessionResult {
  const { data, isLoading, error } = useSessions({
    meta: { range: { from: range.from, to: range.to } },
  });

  const statistic = useMemo(
    () => parseAverageSession(data?.items ?? [], range),
    [data, range],
  );

  return {
    ...statistic,
    isLoading,
    error,
  };
}
