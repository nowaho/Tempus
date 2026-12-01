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
      total_minutes INTEGER,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      activity_id TEXT REFERENCES activities(id) ON DELETE SET NULL,
      title TEXT NOT NULL,
      description TEXT,
      paused_duration INTEGER NOT NULL DEFAULT 0,
      started_at INTEGER NOT NULL,
      paused_at INTEGER,
      ended_at INTEGER
    );

    CREATE INDEX IF NOT EXISTS idx_sessions_activity_id ON sessions(activity_id);
    CREATE INDEX IF NOT EXISTS idx_sessions_started_at ON sessions(started_at DESC);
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
