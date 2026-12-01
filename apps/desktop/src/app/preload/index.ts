import { contextBridge } from "electron";
import type { ElectronApi } from "shared/ipc/api";
import { dbApi } from "./db";
import { windowMenu } from "./window-menu";

const API: ElectronApi = {
  menu: windowMenu,
  db: dbApi,
};

contextBridge.exposeInMainWorld("electron", API);
