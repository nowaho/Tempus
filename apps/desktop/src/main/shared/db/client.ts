import Database from "better-sqlite3";
import { app } from "electron";
import path from "node:path";

let dbInstance: Database.Database | null = null;

function initSchema(db: Database.Database): void {
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS activities (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      icon TEXT NOT NULL,
      color TEXT,
      description TEXT,
      planned_minutes INTEGER,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      activity_id TEXT REFERENCES activities(id) ON DELETE SET NULL,
      title TEXT NOT NULL,
      description TEXT,
      started_at INTEGER NOT NULL,
      ended_at INTEGER
    );

    CREATE INDEX IF NOT EXISTS idx_sessions_activity_id ON sessions(activity_id);
    CREATE INDEX IF NOT EXISTS idx_sessions_started_at ON sessions(started_at DESC);

    CREATE TABLE IF NOT EXISTS session_pauses (
      id TEXT PRIMARY KEY,
      session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
      started_at INTEGER NOT NULL,
      ended_at INTEGER,
      CHECK (ended_at IS NULL OR ended_at >= started_at)
    );

    CREATE INDEX IF NOT EXISTS idx_session_pauses_session_id
      ON session_pauses(session_id);
    CREATE INDEX IF NOT EXISTS idx_session_pauses_started_at
      ON session_pauses(started_at);
    CREATE UNIQUE INDEX IF NOT EXISTS idx_session_pauses_one_open
      ON session_pauses(session_id)
      WHERE ended_at IS NULL;
  `);
}

export function getDb(): Database.Database {
  if (!dbInstance) {
    const dbPath = path.join(app.getPath("userData"), "tempus.db");
    dbInstance = new Database(dbPath);
    initSchema(dbInstance);
  }
  return dbInstance;
}

export function closeDb(): void {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}
