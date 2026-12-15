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

/** A tracked pause inside a session. `endedAt` is null while the pause is active. */
export interface SessionPauseRecord {
  /** Unique identifier of the pause. */
  id: string;
  /** Session the pause belongs to. */
  sessionId: string;
  /** Pause start as a Unix timestamp in milliseconds. */
  startedAt: number;
  /** Pause end as a Unix timestamp in milliseconds; null while paused. */
  endedAt: number | null;
}

export interface Session {
  /** Unique identifier of the session. */
  id: string;
  /** Activity associated with the session; null when no activity is selected. */
  activity: Activity | null;
  /** Title of the session. */
  title: string;
  description?: string;
  /** Session start time as a Unix timestamp in milliseconds (like Date.now()). */
  startedAt: number;
  /** Session end time as a Unix timestamp in milliseconds; null until the session ends. */
  endedAt: number | null;
  /** Recorded pause intervals, ordered by start time. Single source of truth for pauses. */
  pauses: SessionPauseRecord[];
}
