import type { Activity } from "@ren/entities/Activity";

export interface Session {
  /** Unique identifier of the session. */
  id: string;
  /** Activity associated with the session; null when no activity is selected. */
  activity: Activity | null;
  /** Optional text describing the session; undefined when no description is provided. */
  description: string | undefined;
  /** Total duration of completed pauses in milliseconds, excluding the current pause. */
  pausedDuration: number;
  /** Session start time as a Unix timestamp in milliseconds (like Date.now()). */
  startedAt: number;
  /** Current pause start as a Unix timestamp in milliseconds; null when not paused. */
  pausedAt: number | null;
  /** Session end time as a Unix timestamp in milliseconds; null until the session ends. */
  endedAt: number | null;
}
