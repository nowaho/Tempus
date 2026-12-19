import type { PeriodRange } from "@/entities/Statistic";

export interface AverageSessionResult {
  /** Average focus duration of sessions inside the period, in milliseconds. */
  averageMs: number;
  /** Median focus duration of sessions inside the period, in milliseconds. */
  medianMs: number;
  /** Number of completed sessions with focus time inside the period. */
  sessionCount: number;
  /** Longest session inside the period. */
  longestSession: {
    durationMs: number;
    activityName: string;
    /** Activity color used by the session, when the activity has one. */
    activityColor?: string;
  } | null;
}

export interface AverageSessionStatisticProps {
  range: PeriodRange;
  className?: string;
}
