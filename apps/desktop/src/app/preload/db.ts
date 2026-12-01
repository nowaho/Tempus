import { ipcRenderer } from "electron";
import type { DbApi } from "shared/ipc/db";
import type {
  CreateActivityDto,
  CreateSessionDto,
  UpdateActivityDto,
  UpdateSessionDto,
} from "shared/types";

export const dbApi: DbApi = {
  activities: {
    getAll: (page?: number) =>
      ipcRenderer.invoke("db:activities:getAll", page),
    getById: (id: string) => ipcRenderer.invoke("db:activities:getById", id),
    create: (dto: CreateActivityDto) =>
      ipcRenderer.invoke("db:activities:create", dto),
    update: (id: string, dto: UpdateActivityDto) =>
      ipcRenderer.invoke("db:activities:update", id, dto),
    delete: (id: string) => ipcRenderer.invoke("db:activities:delete", id),
  },
  sessions: {
    getAll: (page?: number) => ipcRenderer.invoke("db:sessions:getAll", page),
    getActive: () => ipcRenderer.invoke("db:sessions:getActive"),
    getById: (id: string) => ipcRenderer.invoke("db:sessions:getById", id),
    create: (dto: CreateSessionDto) =>
      ipcRenderer.invoke("db:sessions:create", dto),
    update: (id: string, dto: UpdateSessionDto) =>
      ipcRenderer.invoke("db:sessions:update", id, dto),
    delete: (id: string) => ipcRenderer.invoke("db:sessions:delete", id),
  },
};
