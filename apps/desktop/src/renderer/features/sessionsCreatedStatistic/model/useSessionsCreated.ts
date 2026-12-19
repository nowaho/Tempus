import { useMemo } from "react";
import { useSessions } from "@/entities/Session";
import { getPreviousPeriodRange, type PeriodRange } from "@/entities/Statistic";
import { parseSessionsCreated } from "./parseSessionsCreated";
import type { SessionsCreatedStatisticResult } from "./types";

export interface UseSessionsCreatedResult
  extends SessionsCreatedStatisticResult {
  isLoading: boolean;
  error: Error | null;
}

/**
 * Loads completed sessions for `range` and the preceding equal period, then
 * exposes sessions-created totals, trend and adaptive buckets.
 */
export function useSessionsCreated(
  range: PeriodRange,
): UseSessionsCreatedResult {
  const previousRange = useMemo(() => getPreviousPeriodRange(range), [range]);

  const {
    data: sessionsData,
    isLoading: isCurrentLoading,
    error: currentError,
  } = useSessions({
    meta: { range: { from: range.from, to: range.to } },
  });
  const {
    data: previousSessionsData,
    isLoading: isPreviousLoading,
    error: previousError,
  } = useSessions({
    meta: { range: { from: previousRange.from, to: previousRange.to } },
  });

  const statistic = useMemo(
    () =>
      parseSessionsCreated(
        sessionsData?.items ?? [],
        previousSessionsData?.items ?? [],
        range,
      ),
    [sessionsData, previousSessionsData, range],
  );

  return {
    ...statistic,
    isLoading: isCurrentLoading || isPreviousLoading,
    error: currentError ?? previousError ?? null,
  };
}
