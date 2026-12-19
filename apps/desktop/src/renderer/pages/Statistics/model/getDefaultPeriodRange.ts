import { addDays, startOfDay, subDays } from "date-fns";
import type { PeriodRange } from "@/entities/Statistic";

/** Default statistics period: the last 7 days ending today. */
export function getDefaultPeriodRange(now = new Date()): PeriodRange {
  const to = addDays(startOfDay(now), 1);
  const from = subDays(to, 7);

  return { from: from.getTime(), to: to.getTime() };
}
