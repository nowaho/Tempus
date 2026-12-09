import crypto from "node:crypto";
import type {
  ActivityRecord,
  CreateActivityDto,
  Paginated,
  UpdateActivityDto,
} from "shared/types";
import {
  getDb,
  pageBounds,
  paginatedResult,
  sessionFocusMsSql,
} from "#/shared/db";
import { publish } from "#/shared/db/change-emitter";
import { DB_CHANNELS } from "shared/ipc/db";

interface ActivityRow {
  id: string;
  name: string;
  icon: string;
  color: string | null;
  description: string | null;
  planned_minutes: number | null;
  total_minutes: number;
  created_at: string;
}

/**
 * `total_minutes` is not stored: it is the sum of the tracked duration of every
 * completed session linked to the activity, expressed in whole minutes.
 */
const ACTIVITY_SELECT_QUERY = `
  SELECT
    a.id,
    a.name,
    a.icon,
    a.color,
    a.description,
    a.planned_minutes,
    a.created_at,
    CAST(
      COALESCE((
        SELECT SUM(${sessionFocusMsSql("ses")})
        FROM sessions AS ses
        WHERE ses.activity_id = a.id AND ses.ended_at IS NOT NULL
      ), 0) / 60000
      AS INTEGER
    ) AS total_minutes
  FROM activities AS a
`;

export function mapActivityRow(row: ActivityRow): ActivityRecord {
  return {
    id: row.id,
    name: row.name,
    icon: row.icon,
    ...(row.color !== null ? { color: row.color } : {}),
    ...(row.description !== null ? { description: row.description } : {}),
    ...(row.planned_minutes !== null
      ? { plannedMinutes: row.planned_minutes }
      : {}),
    totalMinutes: row.total_minutes,
    createdAt: row.created_at,
  };
}

export function getAllActivities(page?: number): Paginated<ActivityRecord> {
  const db = getDb();
  const bounds = pageBounds(page);
  
  // If no page provided (bounds.limit is undefined), return all data
  if (bounds.limit === undefined) {
    const total = (
      db.prepare("SELECT COUNT(*) AS count FROM activities").get() as {
        count: number;
      }
    ).count;
    const rows = db
      .prepare(`${ACTIVITY_SELECT_QUERY} ORDER BY a.created_at DESC`)
      .all() as ActivityRow[];
    return paginatedResult(page, total, rows.map(mapActivityRow));
  }
  
  const { limit, offset } = bounds;
  const total = (
    db.prepare("SELECT COUNT(*) AS count FROM activities").get() as {
      count: number;
    }
  ).count;
  const rows = db
    .prepare(
      `${ACTIVITY_SELECT_QUERY} ORDER BY a.created_at DESC LIMIT ? OFFSET ?`,
    )
    .all(limit, offset) as ActivityRow[];
  return paginatedResult(page, total, rows.map(mapActivityRow));
}

export function getActivityById(id: string): ActivityRecord | null {
  const db = getDb();
  const row = db
    .prepare(`${ACTIVITY_SELECT_QUERY} WHERE a.id = ?`)
    .get(id) as ActivityRow | undefined;
  return row ? mapActivityRow(row) : null;
}

export function createActivity(dto: CreateActivityDto): ActivityRecord {
  const db = getDb();
  const id = dto.id ?? crypto.randomUUID();
  const createdAt = dto.createdAt ?? new Date().toISOString();

  db.prepare(
    `INSERT INTO activities (id, name, icon, color, description, planned_minutes, created_at)
     VALUES (@id, @name, @icon, @color, @description, @plannedMinutes, @createdAt)`,
  ).run({
    id,
    name: dto.name,
    icon: dto.icon,
    color: dto.color ?? null,
    description: dto.description ?? null,
    plannedMinutes: dto.plannedMinutes ?? null,
    createdAt,
  });

  const record = getActivityById(id)!;
  publish(DB_CHANNELS.activities.changed, record);
  return record;
}

export function updateActivity(
  id: string,
  dto: UpdateActivityDto,
): ActivityRecord | null {
  const existing = getActivityById(id);
  if (!existing) return null;

  const db = getDb();
  db.prepare(
    `UPDATE activities
     SET name = @name,
         icon = @icon,
         color = @color,
         description = @description,
         planned_minutes = @plannedMinutes
     WHERE id = @id`,
  ).run({
    id,
    name: dto.name ?? existing.name,
    icon: dto.icon ?? existing.icon,
    color: dto.color !== undefined ? dto.color : (existing.color ?? null),
    description:
      dto.description !== undefined
        ? dto.description
        : (existing.description ?? null),
    plannedMinutes:
      dto.plannedMinutes !== undefined
        ? dto.plannedMinutes
        : (existing.plannedMinutes ?? null),
  });

  const record = getActivityById(id);
  if (record) publish(DB_CHANNELS.activities.changed, record);
  return record;
}

export function deleteActivity(id: string): boolean {
  const record = getActivityById(id);
  const db = getDb();
  const result = db.prepare("DELETE FROM activities WHERE id = ?").run(id);
  if (result.changes > 0 && record) {
    publish(DB_CHANNELS.activities.changed, record);
  }
  return result.changes > 0;
}
