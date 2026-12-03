import type { CreateActivityDto, CreateSessionDto } from "shared/types";
import { getDb } from "./client";
import { createActivity } from "#/entities/activity/model/repository";
import { createSession } from "#/entities/session/model/repository";
import {mockActivities} from "#/entities/activity"
import {mockSessions} from "#/entities/session"

const toTimestamp = (value: Date | number | null | undefined): number | null => {
  if (value == null) return null;
  return typeof value === "number" ? value : value.getTime();
};

const toRequiredTimestamp = (
  value: Date | number | null | undefined,
  fallback = 0
): number => {
  return toTimestamp(value) ?? fallback;
};

const DEFAULT_ACTIVITIES: CreateActivityDto[] = mockActivities.slice(0, 5).map(
  (activity) => ({
    id: activity.id,
    name: activity.name,
    icon: activity.icon,
    color: activity.color,
    description: activity.description,
    plannedMinutes: activity.plannedMinutes,
    totalMinutes: activity.totalMinutes,
  })
);

const DEFAULT_SESSIONS: CreateSessionDto[] = mockSessions.map((session) => ({
  id: session.id,
  activityId: session.activity?.id ?? null,
  title: session.title,
  description: session.description,
  pausedDuration: session.pausedDuration,
  startedAt: toRequiredTimestamp(session.startedAt),
  pausedAt: toTimestamp(session.pausedAt),
  endedAt: toTimestamp(session.endedAt),
}));

/**
 * Seeds the database with starter activities and sessions.
 * Only inserts when the tables are empty so it is safe to call on every startup.
 */
export function seedDatabase(): void {
  const db = getDb();

  const existingCount = (
    db.prepare("SELECT COUNT(*) AS count FROM activities").get() as { count: number }
  ).count;

  if (existingCount > 0) return;

  for (const activity of DEFAULT_ACTIVITIES) {
    createActivity(activity);
  }

  for (const session of DEFAULT_SESSIONS) {
    createSession(session);
  }
}