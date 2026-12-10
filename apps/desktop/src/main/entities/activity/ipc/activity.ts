import { ipcMain } from "electron";
import type {
  ActivityListQuery,
  CreateActivityDto,
  UpdateActivityDto,
} from "shared/types";
import { subscribe } from "#/shared/db/change-emitter";
import { DB_CHANNELS } from "shared/ipc/db";
import {
  createActivity,
  deleteActivity,
  getActivityById,
  getAllActivities,
  updateActivity,
} from "../model/repository";

export function registerActivityIpcHandlers(): void {
  ipcMain.handle(
    DB_CHANNELS.activities.getAll,
    (_event, query?: ActivityListQuery) => getAllActivities(query),
  );
  ipcMain.handle(DB_CHANNELS.activities.getById, (_event, id: string) =>
    getActivityById(id),
  );
  ipcMain.handle(DB_CHANNELS.activities.create, (_event, dto: CreateActivityDto) =>
    createActivity(dto),
  );
  ipcMain.handle(
    DB_CHANNELS.activities.update,
    (_event, id: string, dto: UpdateActivityDto) => updateActivity(id, dto),
  );
  ipcMain.handle(DB_CHANNELS.activities.delete, (_event, id: string) =>
    deleteActivity(id),
  );

  // Subscribe the renderer to activity change notifications so the UI can update.
  ipcMain.on(DB_CHANNELS.activities.changed, (event) => {
    subscribe(DB_CHANNELS.activities.changed, event.sender);
  });
}
