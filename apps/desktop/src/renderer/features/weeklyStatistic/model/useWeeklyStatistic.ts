import { useMemo, useState } from "react";
import { useSessions } from "@/entities/Session";
import {
  getWeeklyStatistic,
  getWeeklyStatisticRange,
} from "./weeklyStatistic";

export function useWeeklyStatistic() {
  const [now] = useState(() => Date.now());
  const range = useMemo(() => getWeeklyStatisticRange(now), [now]);

  const { data, isLoading, error } = useSessions({ meta: { range } });
  const statistic = useMemo(
    () => getWeeklyStatistic(data?.items ?? [], now),
    [data, now],
  );

  return {
    ...statistic,
    isLoading,
    error,
  };
}
