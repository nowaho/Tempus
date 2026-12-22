import { ipcMain } from "electron";
import type {
  CreateSessionDto,
  SessionListQuery,
  UpdateSessionDto,
} from "shared/types";
import { subscribe } from "#/shared/db/change-emitter";
import { DB_CHANNELS } from "shared/ipc/db";
import {
  createSession,
  deleteSession,
  getActiveSessions,
  getAllSessions,
  getSessionById,
  updateSession,
} from "../model/repository";

export function registerSessionIpcHandlers(): void {
  ipcMain.handle(
    DB_CHANNELS.sessions.getAll,
    (_event, query?: SessionListQuery) => getAllSessions(query),
  );
  ipcMain.handle(DB_CHANNELS.sessions.getActive, () => getActiveSessions());
  ipcMain.handle(DB_CHANNELS.sessions.getById, (_event, id: string) =>
    getSessionById(id),
  );
  ipcMain.handle(DB_CHANNELS.sessions.create, (_event, dto: CreateSessionDto) =>
    createSession(dto),
  );
  ipcMain.handle(
    DB_CHANNELS.sessions.update,
    (_event, id: string, dto: UpdateSessionDto) => updateSession(id, dto),
  );
  ipcMain.handle(DB_CHANNELS.sessions.delete, (_event, id: string) =>
    deleteSession(id),
  );

  // Subscribe the renderer to session change notifications so the UI can update.
  ipcMain.on(DB_CHANNELS.sessions.changed, (event) => {
    subscribe(DB_CHANNELS.sessions.changed, event.sender);
  });

  // Pauses are owned by sessions; subscribe renderers to pause changes too.
  ipcMain.on(DB_CHANNELS.pauses.changed, (event) => {
    subscribe(DB_CHANNELS.pauses.changed, event.sender);
  });
}
