import { useMemo } from "react";
import { useSessions } from "@/entities/Session";
import type { PeriodRange } from "@/entities/Statistic";
import { parseSessionsActiveChart } from "./parseSessionsActiveChart";
import type { SessionsActiveChartItem } from "./types";

export interface UseSessionsActiveChartResult {
  items: SessionsActiveChartItem[];
  /** Total paused time of the sessions inside the period, in minutes. */
  totalPauseMinutes: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Loads completed sessions overlapping `range` and exposes weekly session
 * activity (pauses excluded) plus total paused minutes for the period.
 */
export function useSessionsActiveChart(
  range: PeriodRange,
): UseSessionsActiveChartResult {
  const { data, isLoading, error } = useSessions({
    meta: { range: { from: range.from, to: range.to } },
  });

  const items = useMemo(
    () => parseSessionsActiveChart(data?.items ?? [], range),
    [data, range],
  );

  const totalPauseMinutes = useMemo(
    () => items.reduce((sum, item) => sum + item.pauseMinutes, 0),
    [items],
  );

  return { items, totalPauseMinutes, isLoading, error };
}
