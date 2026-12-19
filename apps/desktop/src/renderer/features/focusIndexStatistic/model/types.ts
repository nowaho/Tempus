import type { PeriodRange } from "@/entities/Statistic";

export interface FocusIndexResult {
  /** Focus quality score from 0 to 100. */
  index: number;
  /** Share of sessions longer than 30 minutes, in percent. */
  longSessionShare: number;
  /** Number of completed sessions with focus time inside the period. */
  sessionCount: number;
  /** Number of sessions longer than 30 minutes. */
  longSessionCount: number;
}

export interface FocusIndexStatisticProps {
  range: PeriodRange;
  className?: string;
}
