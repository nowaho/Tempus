import type { Activity } from "@ren/entities/Activity";

export interface Session {
  id: string;
  activity: Activity | null;
  description: string | undefined;
  pausedDuration: number;
  startedAt: number;
  pausedAt: number | null;
  endedAt: number | null;
}
