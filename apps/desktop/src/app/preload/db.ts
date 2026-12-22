import { ipcRenderer, type IpcRendererEvent } from "electron";
import type { DbApi } from "shared/ipc/db";
import { DB_CHANNELS } from "shared/ipc/db";
import type {
  ActivityListQuery,
  ActivityRecord,
  CreateActivityDto,
  CreateSessionDto,
  SessionListQuery,
  SessionRecord,
  UpdateActivityDto,
  UpdateSessionDto,
} from "shared/types";

export const dbApi: DbApi = {
  activities: {
    getAll: (query?: ActivityListQuery) =>
      ipcRenderer.invoke(DB_CHANNELS.activities.getAll, query),
    getById: (id: string) =>
      ipcRenderer.invoke(DB_CHANNELS.activities.getById, id),
    create: (dto: CreateActivityDto) =>
      ipcRenderer.invoke(DB_CHANNELS.activities.create, dto),
    update: (id: string, dto: UpdateActivityDto) =>
      ipcRenderer.invoke(DB_CHANNELS.activities.update, id, dto),
    delete: (id: string) =>
      ipcRenderer.invoke(DB_CHANNELS.activities.delete, id),
    onChange: (callback: (record: ActivityRecord) => void) => {
      // Ask main to subscribe this renderer before listening for events.
      ipcRenderer.send(DB_CHANNELS.activities.changed);
      const listener = (_event: IpcRendererEvent, record: ActivityRecord) =>
        callback(record);
      ipcRenderer.on(DB_CHANNELS.activities.changed, listener);
      return () => {
        ipcRenderer.removeListener(
          DB_CHANNELS.activities.changed,
          listener,
        );
      };
    },
  },
  sessions: {
    getAll: (query?: SessionListQuery) =>
      ipcRenderer.invoke(DB_CHANNELS.sessions.getAll, query),
    getActive: () => ipcRenderer.invoke(DB_CHANNELS.sessions.getActive),
    getById: (id: string) =>
      ipcRenderer.invoke(DB_CHANNELS.sessions.getById, id),
    create: (dto: CreateSessionDto) =>
      ipcRenderer.invoke(DB_CHANNELS.sessions.create, dto),
    update: (id: string, dto: UpdateSessionDto) =>
      ipcRenderer.invoke(DB_CHANNELS.sessions.update, id, dto),
    delete: (id: string) =>
      ipcRenderer.invoke(DB_CHANNELS.sessions.delete, id),
    onChange: (callback: (record: SessionRecord) => void) => {
      // Ask main to subscribe this renderer before listening for events.
      ipcRenderer.send(DB_CHANNELS.sessions.changed);
      const listener = (_event: IpcRendererEvent, record: SessionRecord) =>
        callback(record);
      ipcRenderer.on(DB_CHANNELS.sessions.changed, listener);
      return () => {
        ipcRenderer.removeListener(
          DB_CHANNELS.sessions.changed,
          listener,
        );
      };
    },
  },
  pauses: {
    onChange: (callback: (record: SessionRecord) => void) => {
      // Ask main to subscribe this renderer before listening for events.
      ipcRenderer.send(DB_CHANNELS.pauses.changed);
      const listener = (_event: IpcRendererEvent, record: SessionRecord) =>
        callback(record);
      ipcRenderer.on(DB_CHANNELS.pauses.changed, listener);
      return () => {
        ipcRenderer.removeListener(DB_CHANNELS.pauses.changed, listener);
      };
    },
  },
};
