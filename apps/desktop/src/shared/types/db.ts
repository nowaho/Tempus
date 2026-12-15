import type { SessionPauseRecord } from "./entity";

export interface ActivityRecord {
  id: string;
  name: string;
  icon: string;
  color?: string;
  description?: string;
  plannedMinutes?: number;
  /** Derived total focus time in minutes, calculated from completed sessions. */
  totalMinutes?: number;
  createdAt?: string;
}

export type CreateActivityDto = Omit<
  ActivityRecord,
  "id" | "createdAt" | "totalMinutes"
> & {
  id?: string;
  createdAt?: string;
};

export type UpdateActivityDto = Partial<
  Omit<ActivityRecord, "id" | "totalMinutes">
>;

export interface SessionRecord {
  id: string;
  activity: ActivityRecord | null;
  title: string;
  description?: string;
  startedAt: number;
  endedAt: number | null;
  pauses: SessionPauseRecord[];
}

export interface CreateSessionPauseDto {
  startedAt: number;
  endedAt?: number | null;
}

export interface CreateSessionDto {
  id?: string;
  activityId: string | null;
  title: string;
  description?: string;
  startedAt: number;
  endedAt?: number | null;
  pauses?: CreateSessionPauseDto[];
}

export type SessionPauseAction = "start" | "stop";

export interface UpdateSessionDto {
  activityId?: string | null;
  title?: string;
  description?: string;
  startedAt?: number;
  endedAt?: number | null;
  pauseAction?: SessionPauseAction;
}
