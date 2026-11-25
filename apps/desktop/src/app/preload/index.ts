import { contextBridge } from "electron";
import type { ElectronApi } from "shared/ipc/api";
import { windowMenu } from "./window-menu";

const API: ElectronApi = {
  menu: windowMenu,
};

contextBridge.exposeInMainWorld("electron", API);
