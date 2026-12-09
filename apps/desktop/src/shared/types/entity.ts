import type {IconName} from "shared/types"

export type Activity = {
  id: string
  name: string
  icon: IconName
  color?: string;
  description?: string
  plannedMinutes?: number
  /** Derived total focus time in minutes, calculated from completed sessions. */
  totalMinutes?: number
  createdAt?: string
}

export interface Session {
  /** Unique identifier of the session. */
  id: string;
  /** Activity associated with the session; null when no activity is selected. */
  activity: Activity | null;
  /** Title of the session. */
  title: string;
  description?: string;
  /** Total duration of completed pauses in milliseconds, excluding the current pause. */
  pausedDuration: number;
  /** Session start time as a Unix timestamp in milliseconds (like Date.now()). */
  startedAt: number;
  /** Current pause start as a Unix timestamp in milliseconds; null when not paused. */
  pausedAt: number | null;
  /** Session end time as a Unix timestamp in milliseconds; null until the session ends. */
  endedAt: number | null;
}
