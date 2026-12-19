import { useMemo } from "react";
import { useSessions } from "@/entities/Session";
import type { PeriodRange } from "@/entities/Statistic";
import { parseFocusIndex } from "./parseFocusIndex";
import type { FocusIndexResult } from "./types";

export interface UseFocusIndexResult extends FocusIndexResult {
  isLoading: boolean;
  error: Error | null;
}

/**
 * Loads completed sessions overlapping `range` and exposes the focus index
 * plus the share of sessions longer than 30 minutes.
 */
export function useFocusIndex(range: PeriodRange): UseFocusIndexResult {
  const { data, isLoading, error } = useSessions({
    meta: { range: { from: range.from, to: range.to } },
  });

  const statistic = useMemo(
    () => parseFocusIndex(data?.items ?? [], range),
    [data, range],
  );

  return {
    ...statistic,
    isLoading,
    error,
  };
}
