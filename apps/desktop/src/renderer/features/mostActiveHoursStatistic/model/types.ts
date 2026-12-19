import type { PeriodRange } from "@/entities/Statistic";

export interface MostActiveHourItem {
  /** Local hour of day, 0–23. */
  hour: number;
  /** Focus time inside this hour of day across the whole period, in ms. */
  focusMs: number;
}

export interface MostActiveHoursResult {
  /** 24 hour-of-day buckets, ordered from 00:00 to 23:00. */
  items: MostActiveHourItem[];
  /** Hour with the most focus time inside the period. */
  peak: MostActiveHourItem | null;
  /** Total focus time inside the period, in ms. */
  totalFocusMs: number;
}

export interface MostActiveHoursStatisticProps {
  range: PeriodRange;
  className?: string;
}
