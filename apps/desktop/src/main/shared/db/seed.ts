import type { CreateActivityDto, CreateSessionDto } from "shared/types";
import { getDb } from "./client";
import { createActivity } from "#/entities/activity/model/repository";
import { createSession } from "#/entities/session/model/repository";

const DEFAULT_ACTIVITIES: CreateActivityDto[] = [
  {
    id: "activity-work",
    name: "Work",
    icon: "💼",
    color: "#3b82f6",
    description: "Professional work and tasks",
    plannedMinutes: 480,
    totalMinutes: 0,
  },
  {
    id: "activity-study",
    name: "Study",
    icon: "📚",
    color: "#10b981",
    description: "Learning and education",
    plannedMinutes: 120,
    totalMinutes: 0,
  },
  {
    id: "activity-exercise",
    name: "Exercise",
    icon: "🏃",
    color: "#ef4444",
    description: "Physical activity and workouts",
    plannedMinutes: 60,
    totalMinutes: 0,
  },
  {
    id: "activity-reading",
    name: "Reading",
    icon: "📖",
    color: "#8b5cf6",
    description: "Books and articles",
    plannedMinutes: 30,
    totalMinutes: 0,
  },
  {
    id: "activity-projects",
    name: "Personal Projects",
    icon: "🛠️",
    color: "#f59e0b",
    description: "Side projects and hobbies",
    plannedMinutes: 240,
    totalMinutes: 0,
  },
];

const now = Date.now();
const oneHour = 60 * 60 * 1000;
const oneDay = 24 * oneHour;

const DEFAULT_SESSIONS: CreateSessionDto[] = [
  {
    id: "session-work-1",
    activityId: "activity-work",
    title: "Morning deep work",
    description: "Focused project work",
    pausedDuration: 0,
    startedAt: now - 2 * oneDay - 3 * oneHour,
    endedAt: now - 2 * oneDay - 1 * oneHour,
  },
  {
    id: "session-study-1",
    activityId: "activity-study",
    title: "Evening study session",
    description: "Reviewing course material",
    pausedDuration: 15 * 60 * 1000, // 15 min paused
    startedAt: now - oneDay - 2 * oneHour,
    endedAt: now - oneDay - 45 * 60 * 1000,
  },
  {
    id: "session-exercise-1",
    activityId: "activity-exercise",
    title: "Gym workout",
    description: "Strength training",
    pausedDuration: 0,
    startedAt: now - 90 * 60 * 1000,
    endedAt: now - 30 * 60 * 1000,
  },
  {
    id: "session-reading-1",
    activityId: "activity-reading",
    title: "Bedtime reading",
    description: "Reading before sleep",
    pausedDuration: 0,
    startedAt: now - 30 * 60 * 1000,
    endedAt: null, // still active
  },
];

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