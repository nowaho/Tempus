import { useMemo, useState } from "react";
import { getLocalDayStarts } from "./days";
import { useStatistic } from "./useStatistic";

export interface UseTodayStatisticResult {
  /** Focus time of all completed sessions that overlap today, pauses excluded. */
  focusMs: number;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Read model for the Overview "Time today" header. Loads every session that
 * overlaps the current local day and sums its focus time inside that day.
 */
export function useTodayStatistic(): UseTodayStatisticResult {
  const [now] = useState(() => Date.now());
  const dayStarts = useMemo(() => getLocalDayStarts(now, 2), [now]);
  const today = dayStarts[0];

  const { days, isLoading, error } = useStatistic({
    from: today,
    to: dayStarts[1],
    days: [today],
  });

  return {
    focusMs: days[0]?.focusMs ?? 0,
    isLoading,
    error,
  };
}
