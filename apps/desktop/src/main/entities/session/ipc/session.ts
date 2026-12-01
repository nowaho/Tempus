import { ipcMain } from "electron";
import type { CreateSessionDto, UpdateSessionDto } from "shared/types";
import {
  createSession,
  deleteSession,
  getActiveSessions,
  getAllSessions,
  getSessionById,
  updateSession,
} from "../model/repository";

export function registerSessionIpcHandlers(): void {
  ipcMain.handle("db:sessions:getAll", (_event, page?: number) =>
    getAllSessions(page),
  );
  ipcMain.handle("db:sessions:getActive", () => getActiveSessions());
  ipcMain.handle("db:sessions:getById", (_event, id: string) =>
    getSessionById(id),
  );
  ipcMain.handle("db:sessions:create", (_event, dto: CreateSessionDto) =>
    createSession(dto),
  );
  ipcMain.handle(
    "db:sessions:update",
    (_event, id: string, dto: UpdateSessionDto) => updateSession(id, dto),
  );
  ipcMain.handle("db:sessions:delete", (_event, id: string) =>
    deleteSession(id),
  );
}
