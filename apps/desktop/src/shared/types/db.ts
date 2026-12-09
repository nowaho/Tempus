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
  pausedDuration: number;
  startedAt: number;
  pausedAt: number | null;
  endedAt: number | null;
}

export interface CreateSessionDto {
  id?: string;
  activityId: string | null;
  title: string;
  description?: string;
  pausedDuration?: number;
  startedAt: number;
  pausedAt?: number | null;
  endedAt?: number | null;
}

export interface UpdateSessionDto {
  activityId?: string | null;
  title?: string;
  description?: string;
  pausedDuration?: number;
  startedAt?: number;
  pausedAt?: number | null;
  endedAt?: number | null;
}

export const PAGE_SIZE = 15;

export interface Pages {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
}

export interface Paginated<T> {
  items: T[];
  pages: Pages;
}
