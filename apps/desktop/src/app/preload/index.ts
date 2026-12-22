import { contextBridge } from "electron";
import type { ElectronApi } from "shared/ipc/api";
import { dbApi } from "./db";
import { windowMenu } from "./window-menu";
import { mcpApi } from "./mcp";

const API: ElectronApi = {
  menu: windowMenu,
  db: dbApi,
  mcp: mcpApi,
};

contextBridge.exposeInMainWorld("electron", API);
