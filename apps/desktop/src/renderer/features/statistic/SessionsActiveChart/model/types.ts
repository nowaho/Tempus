import type { PeriodRange } from "@/entities/Statistic";

export interface SessionsActiveChartItem {
  /** Bucket label, e.g. "Week 1", "Mon 15", "14:00". */
  label: string;
  /** Focus time inside the bucket, in hours (pauses excluded). */
  hours: number;
  /** Paused time inside the bucket, in minutes. */
  pauseMinutes: number;
}

export interface SessionsActiveChartProps {
  range: PeriodRange;
  className?: string;
}
