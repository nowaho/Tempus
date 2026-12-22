import crypto from "node:crypto";
import type {
  ActivityRecord,
  CreateSessionDto,
  CreateSessionPauseDto,
  MetaRange,
  Paged,
  SessionListQuery,
  SessionPauseRecord,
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
  started_at: number;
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

interface SessionPauseRow {
  id: string;
  session_id: string;
  started_at: number;
  ended_at: number | null;
}

const SESSION_SELECT_QUERY = `
  SELECT
    s.id,
    s.activity_id,
    s.title,
    s.description,
    s.started_at,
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
  description: "s.description",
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

function mapPauseRow(row: SessionPauseRow): SessionPauseRecord {
  return {
    id: row.id,
    sessionId: row.session_id,
    startedAt: row.started_at,
    endedAt: row.ended_at,
  };
}

/**
 * Loads pauses for many sessions in one query. SQLite has a limit on bound
 * parameters, so ids are read in chunks.
 */
function getPausesBySessionIds(
  sessionIds: readonly string[],
): Map<string, SessionPauseRecord[]> {
  const pausesBySession = new Map<string, SessionPauseRecord[]>();
  if (sessionIds.length === 0) return pausesBySession;

  const db = getDb();
  const chunkSize = 500;

  for (let start = 0; start < sessionIds.length; start += chunkSize) {
    const chunk = sessionIds.slice(start, start + chunkSize);
    const placeholders = chunk.map(() => "?").join(", ");
    const rows = db
      .prepare(
        `SELECT id, session_id, started_at, ended_at
         FROM session_pauses
         WHERE session_id IN (${placeholders})
         ORDER BY started_at ASC, id ASC`,
      )
      .all(...chunk) as SessionPauseRow[];

    for (const row of rows) {
      const list = pausesBySession.get(row.session_id);
      if (list) {
        list.push(mapPauseRow(row));
      } else {
        pausesBySession.set(row.session_id, [mapPauseRow(row)]);
      }
    }
  }

  return pausesBySession;
}

function insertPauseRows(
  sessionId: string,
  pauses: readonly CreateSessionPauseDto[] | undefined,
): void {
  if (!pauses || pauses.length === 0) return;

  const db = getDb();
  const insert = db.prepare(
    `INSERT INTO session_pauses (id, session_id, started_at, ended_at)
     VALUES (@id, @sessionId, @startedAt, @endedAt)`,
  );

  for (const pause of pauses) {
    const endedAt = pause.endedAt ?? null;
    if (endedAt !== null && endedAt < pause.startedAt) continue;

    insert.run({
      id: crypto.randomUUID(),
      sessionId,
      startedAt: pause.startedAt,
      endedAt,
    });
  }
}

interface OpenPauseRow {
  id: string;
  started_at: number;
}

function getOpenPauses(sessionId: string): OpenPauseRow[] {
  return getDb()
    .prepare(
      `SELECT id, started_at
       FROM session_pauses
       WHERE session_id = ? AND ended_at IS NULL
       ORDER BY started_at ASC`,
    )
    .all(sessionId) as OpenPauseRow[];
}

/** Closes every active pause of the session at `endedAt` (or later). */
function closeOpenPauses(sessionId: string, endedAt: number): void {
  const openPauses = getOpenPauses(sessionId);
  if (openPauses.length === 0) return;

  const close = getDb().prepare(
    `UPDATE session_pauses SET ended_at = ? WHERE id = ?`,
  );
  for (const pause of openPauses) {
    close.run(Math.max(endedAt, pause.started_at), pause.id);
  }
}

/**
 * Keeps pause intervals aligned with the session start. Start time can be
 * edited through the form, and pauses are stored as absolute timestamps.
 */
function shiftPauses(sessionId: string, delta: number): void {
  if (delta === 0) return;

  getDb()
    .prepare(
      `UPDATE session_pauses
       SET started_at = started_at + @delta,
           ended_at = CASE WHEN ended_at IS NULL THEN NULL ELSE ended_at + @delta END
       WHERE session_id = @sessionId`,
    )
    .run({ delta, sessionId });
}

function pausesChanged(
  previous: readonly SessionPauseRecord[],
  next: readonly SessionPauseRecord[],
): boolean {
  if (previous.length !== next.length) return true;
  return previous.some((pause, index) => {
    const other = next[index];
    return (
      pause.id !== other.id ||
      pause.startedAt !== other.startedAt ||
      pause.endedAt !== other.endedAt
    );
  });
}

function mapSessionRow(
  row: SessionJoinedRow,
  pauses: SessionPauseRecord[] = [],
): SessionRecord {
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
    startedAt: row.started_at,
    endedAt: row.ended_at,
    pauses,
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

  const pausesBySession = getPausesBySessionIds(rows.map((row) => row.id));

  return paginatedResult(
    resolved,
    total,
    rows.map((row) => mapSessionRow(row, pausesBySession.get(row.id) ?? [])),
  );
}

export function getActiveSessions(): SessionRecord[] {
  const db = getDb();
  const rows = db
    .prepare(
      `${SESSION_SELECT_QUERY} WHERE s.ended_at IS NULL ORDER BY s.started_at ASC`,
    )
    .all() as SessionJoinedRow[];

  const pausesBySession = getPausesBySessionIds(rows.map((row) => row.id));
  return rows.map((row) =>
    mapSessionRow(row, pausesBySession.get(row.id) ?? []),
  );
}

export function getSessionById(id: string): SessionRecord | null {
  const db = getDb();
  const row = db
    .prepare(`${SESSION_SELECT_QUERY} WHERE s.id = ?`)
    .get(id) as SessionJoinedRow | undefined;
  if (!row) return null;

  const pauses = getPausesBySessionIds([id]).get(id) ?? [];
  return mapSessionRow(row, pauses);
}

export function createSession(dto: CreateSessionDto): SessionRecord {
  const db = getDb();
  const id = dto.id ?? crypto.randomUUID();

  const insertSession = db.transaction(() => {
    db.prepare(
      `INSERT INTO sessions (id, activity_id, title, description, started_at, ended_at)
       VALUES (@id, @activityId, @title, @description, @startedAt, @endedAt)`,
    ).run({
      id,
      activityId: dto.activityId ?? null,
      title: dto.title,
      description: dto.description ?? null,
      startedAt: dto.startedAt,
      endedAt: dto.endedAt ?? null,
    });

    insertPauseRows(id, dto.pauses);
  });

  insertSession();

  const record = getSessionById(id)!;
  publish(DB_CHANNELS.sessions.changed, record);
  if (record.pauses.length > 0) {
    publish(DB_CHANNELS.pauses.changed, record);
  }
  return record;
}

export function updateSession(
  id: string,
  dto: UpdateSessionDto,
): SessionRecord | null {
  const existing = getSessionById(id);
  if (!existing) return null;

  const nextStartedAt = dto.startedAt ?? existing.startedAt;
  const startDelta = nextStartedAt - existing.startedAt;
  const nextEndedAt =
    dto.endedAt !== undefined ? dto.endedAt : existing.endedAt;
  const now = Date.now();

  const db = getDb();
  const applyUpdate = db.transaction(() => {
    db.prepare(
      `UPDATE sessions
       SET activity_id = @activityId,
           title = @title,
           description = @description,
           started_at = @startedAt,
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
      startedAt: nextStartedAt,
      endedAt: nextEndedAt,
    });

    shiftPauses(id, startDelta);

    if (
      dto.pauseAction === "start" &&
      nextEndedAt === null &&
      getOpenPauses(id).length === 0
    ) {
      insertPauseRows(id, [{ startedAt: now }]);
    } else if (dto.pauseAction === "stop") {
      closeOpenPauses(id, existing.endedAt ?? now);
    }

    // Ending a session while paused closes the final pause at its end.
    if (nextEndedAt !== null) {
      closeOpenPauses(id, nextEndedAt);
    }
  });

  applyUpdate();

  const record = getSessionById(id);
  if (record) {
    publish(DB_CHANNELS.sessions.changed, record);
    if (pausesChanged(existing.pauses, record.pauses)) {
      publish(DB_CHANNELS.pauses.changed, record);
    }
  }
  return record;
}

export function deleteSession(id: string): boolean {
  const record = getSessionById(id);
  const db = getDb();
  const result = db.prepare("DELETE FROM sessions WHERE id = ?").run(id);
  if (result.changes > 0 && record) {
    publish(DB_CHANNELS.sessions.changed, record);
    if (record.pauses.length > 0) {
      publish(DB_CHANNELS.pauses.changed, record);
    }
  }
  return result.changes > 0;
}
