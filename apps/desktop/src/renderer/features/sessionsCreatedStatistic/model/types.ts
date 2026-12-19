import type { PeriodBucketUnit, PeriodRange } from "@/entities/Statistic";

/** Bucket scale chosen from the length of the requested period. */
export type SessionsCreatedBucketUnit = PeriodBucketUnit;

export interface SessionsCreatedChartItem {
  /** Short axis label, e.g. `00`, `Mon`, `1–7`, `Jan`. */
  label: string;
  /** Full label shown in the tooltip, e.g. `Jan 5 – Jan 11`. */
  rangeLabel: string;
  /** Inclusive bucket start (epoch ms). */
  from: number;
  /** Exclusive bucket end (epoch ms). */
  to: number;
  /** Completed sessions created inside the bucket. */
  count: number;
}

export interface SessionsCreatedStatisticResult {
  /** Sessions per bucket in chronological order. */
  items: SessionsCreatedChartItem[];
  /** Completed sessions created inside the requested period. */
  total: number;
  /** Completed sessions created inside the preceding equal period. */
  previousTotal: number;
  /** Percentage change vs previous period; `null` when previous total is 0. */
  deltaPercent: number | null;
  unit: SessionsCreatedBucketUnit;
}

export interface SessionsCreatedStatisticProps {
  range: PeriodRange;
  className?: string;
}
