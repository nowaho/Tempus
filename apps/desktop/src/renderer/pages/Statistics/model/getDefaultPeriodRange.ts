import type { PeriodRange } from "@/entities/Statistic";

/** Current local week: Monday 00:00 inclusive to next Monday 00:00 exclusive. */
export function getDefaultPeriodRange(now = new Date()): PeriodRange {
  const from = new Date(now);
  from.setHours(0, 0, 0, 0);
  const daysSinceMonday = (from.getDay() + 6) % 7;
  from.setDate(from.getDate() - daysSinceMonday);

  const to = new Date(from);
  to.setDate(to.getDate() + 7);

  return { from: from.getTime(), to: to.getTime() };
}
