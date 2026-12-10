import crypto from "node:crypto";
import type {
  ActivityRecord,
  CreateSessionDto,
  MetaRange,
  Paged,
  SessionListQuery,
  SessionRecord,
  SessionSortField,
  UpdateSessionDto,
} from "shared/types";
import {
  getDb,
  orderByClause,
  paginatedResult,
  resolveMeta,
  sessionFocusMsSql,
} from "#/shared/db";
import { publish } from "#/shared/db/change-emitter";
import { DB_CHANNELS } from "shared/ipc/db";

interface SessionJoinedRow {
  id: string;
  activity_id: string | null;
  title: string;
  description: string | null;
  paused_duration: number;
  started_at: number;
  paused_at: number | null;
  ended_at: number | null;
  focus_ms: number;
  act_id: string | null;
  act_name: string | null;
  act_icon: string | null;
  act_color: string | null;
  act_description: string | null;
  act_planned_minutes: number | null;
  act_total_minutes: number | null;
  act_created_at: string | null;
}

const SESSION_SELECT_QUERY = `
  SELECT
    s.id,
    s.activity_id,
    s.title,
    s.description,
    s.paused_duration,
    s.started_at,
    s.paused_at,
    s.ended_at,
    CASE
      WHEN s.ended_at IS NOT NULL THEN ${sessionFocusMsSql("s")}
      ELSE 0
    END AS focus_ms,
    a.id AS act_id,
    a.name AS act_name,
    a.icon AS act_icon,
    a.color AS act_color,
    a.description AS act_description,
    a.planned_minutes AS act_planned_minutes,
    CAST(
      COALESCE((
        SELECT SUM(${sessionFocusMsSql("ses")})
        FROM sessions AS ses
        WHERE ses.activity_id = a.id AND ses.ended_at IS NOT NULL
      ), 0) / 60000
      AS INTEGER
    ) AS act_total_minutes,
    a.created_at AS act_created_at
  FROM sessions s
  LEFT JOIN activities a ON s.activity_id = a.id
`;

const SESSION_SORT_COLUMNS: Record<SessionSortField, string> = {
  startedAt: "s.started_at",
  endedAt: "s.ended_at",
  title: "s.title",
  activity: "a.name",
  duration: "focus_ms",
};

interface SqlFilter {
  where: string;
  params: Record<string, number>;
}

/**
 * Keeps sessions that overlap the requested range. `to` is exclusive, so
 * `from = 29.10.2026`, `to = 13.12.2026` includes the whole 12th.
 */
function sessionRangeFilter(range: MetaRange | undefined): SqlFilter {
  if (!range) {
    return { where: "", params: {} };
  }

  const clauses: string[] = [];
  const params: Record<string, number> = {};

  if (range.from !== undefined) {
    clauses.push("(s.ended_at IS NULL OR s.ended_at > @rangeFrom)");
    params.rangeFrom = range.from;
  }
  if (range.to !== undefined) {
    clauses.push("s.started_at < @rangeTo");
    params.rangeTo = range.to;
  }

  return {
    where: clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "",
    params,
  };
}

function mapSessionRow(row: SessionJoinedRow): SessionRecord {
  let activity: ActivityRecord | null = null;
  if (row.act_id !== null && row.act_name !== null && row.act_icon !== null) {
    activity = {
      id: row.act_id,
      name: row.act_name,
      icon: row.act_icon,
      ...(row.act_color !== null ? { color: row.act_color } : {}),
      ...(row.act_description !== null
        ? { description: row.act_description }
        : {}),
      ...(row.act_planned_minutes !== null
        ? { plannedMinutes: row.act_planned_minutes }
        : {}),
      ...(row.act_total_minutes !== null
        ? { totalMinutes: row.act_total_minutes }
        : {}),
      ...(row.act_created_at !== null ? { createdAt: row.act_created_at } : {}),
    };
  }

  return {
    id: row.id,
    activity,
    title: row.title,
    ...(row.description !== null ? { description: row.description } : {}),
    pausedDuration: row.paused_duration,
    startedAt: row.started_at,
    pausedAt: row.paused_at,
    endedAt: row.ended_at,
  };
}

export function getAllSessions(
  query?: SessionListQuery,
): Paged<SessionRecord, SessionSortField> {
  const db = getDb();
  const resolved = resolveMeta(query?.meta, SESSION_SORT_COLUMNS);
  const orderBy = orderByClause(
    resolved.sort,
    SESSION_SORT_COLUMNS,
    "s.started_at DESC",
    "s.id ASC",
  );
  const { where, params } = sessionRangeFilter(resolved.range);

  const total = (
    db
      .prepare(`SELECT COUNT(*) AS count FROM sessions s ${where}`)
      .get(params) as {
      count: number;
    }
  ).count;

  const rows =
    resolved.limit === undefined || resolved.offset === undefined
      ? (db
          .prepare(`${SESSION_SELECT_QUERY} ${where} ${orderBy}`)
          .all(params) as SessionJoinedRow[])
      : (db
          .prepare(
            `${SESSION_SELECT_QUERY} ${where} ${orderBy} LIMIT @limit OFFSET @offset`,
          )
          .all({
            ...params,
            limit: resolved.limit,
            offset: resolved.offset,
          }) as SessionJoinedRow[]);

  return paginatedResult(resolved, total, rows.map(mapSessionRow));
}

export function getActiveSessions(): SessionRecord[] {
  const db = getDb();
  const rows = db
    .prepare(
      `${SESSION_SELECT_QUERY} WHERE s.ended_at IS NULL ORDER BY s.started_at ASC`,
    )
    .all() as SessionJoinedRow[];
  return rows.map(mapSessionRow);
}

export function getSessionById(id: string): SessionRecord | null {
  const db = getDb();
  const row = db
    .prepare(`${SESSION_SELECT_QUERY} WHERE s.id = ?`)
    .get(id) as SessionJoinedRow | undefined;
  return row ? mapSessionRow(row) : null;
}

export function createSession(dto: CreateSessionDto): SessionRecord {
  const db = getDb();
  const id = dto.id ?? crypto.randomUUID();

  db.prepare(
    `INSERT INTO sessions (id, activity_id, title, description, paused_duration, started_at, paused_at, ended_at)
     VALUES (@id, @activityId, @title, @description, @pausedDuration, @startedAt, @pausedAt, @endedAt)`,
  ).run({
    id,
    activityId: dto.activityId ?? null,
    title: dto.title,
    description: dto.description ?? null,
    pausedDuration: dto.pausedDuration ?? 0,
    startedAt: dto.startedAt,
    pausedAt: dto.pausedAt ?? null,
    endedAt: dto.endedAt ?? null,
  });

  const record = getSessionById(id)!;
  publish(DB_CHANNELS.sessions.changed, record);
  return record;
}

export function updateSession(
  id: string,
  dto: UpdateSessionDto,
): SessionRecord | null {
  const existing = getSessionById(id);
  if (!existing) return null;

  const db = getDb();
  db.prepare(
    `UPDATE sessions
     SET activity_id = @activityId,
         title = @title,
         description = @description,
         paused_duration = @pausedDuration,
         started_at = @startedAt,
         paused_at = @pausedAt,
         ended_at = @endedAt
     WHERE id = @id`,
  ).run({
    id,
    activityId:
      dto.activityId !== undefined
        ? dto.activityId
        : (existing.activity?.id ?? null),
    title: dto.title ?? existing.title,
    description:
      dto.description !== undefined
        ? dto.description
        : (existing.description ?? null),
    pausedDuration: dto.pausedDuration ?? existing.pausedDuration,
    startedAt: dto.startedAt ?? existing.startedAt,
    pausedAt: dto.pausedAt !== undefined ? dto.pausedAt : existing.pausedAt,
    endedAt: dto.endedAt !== undefined ? dto.endedAt : existing.endedAt,
  });

  const record = getSessionById(id);
  if (record) publish(DB_CHANNELS.sessions.changed, record);
  return record;
}

export function deleteSession(id: string): boolean {
  const record = getSessionById(id);
  const db = getDb();
  const result = db.prepare("DELETE FROM sessions WHERE id = ?").run(id);
  if (result.changes > 0 && record) {
    publish(DB_CHANNELS.sessions.changed, record);
  }
  return result.changes > 0;
}
