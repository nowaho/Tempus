import { ipcMain } from "electron";
import type { CreateActivityDto, UpdateActivityDto } from "shared/types";
import {
  createActivity,
  deleteActivity,
  getActivityById,
  getAllActivities,
  updateActivity,
} from "../model/repository";

export function registerActivityIpcHandlers(): void {
  ipcMain.handle("db:activities:getAll", (_event, page?: number) =>
    getAllActivities(page),
  );
  ipcMain.handle("db:activities:getById", (_event, id: string) =>
    getActivityById(id),
  );
  ipcMain.handle("db:activities:create", (_event, dto: CreateActivityDto) =>
    createActivity(dto),
  );
  ipcMain.handle(
    "db:activities:update",
    (_event, id: string, dto: UpdateActivityDto) => updateActivity(id, dto),
  );
  ipcMain.handle("db:activities:delete", (_event, id: string) =>
    deleteActivity(id),
  );
}
