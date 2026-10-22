const electron = require("electron");
const { ipcRenderer, contextBridge } = electron;
import type { WindowState } from "./menu";

const apiElectron = {
  menu: {
    minimize: () => ipcRenderer.send("window:minimize"),
    toggleMaximize: () => ipcRenderer.send("window:toggleMaximize"),
    close: () => ipcRenderer.send("window:close"),

    getState: (): Promise<WindowState> => ipcRenderer.invoke("window:getState"),

    onStateChange: (callback: (state: WindowState) => void) => {
      const listener = (_e: Electron.IpcRendererEvent, state: WindowState) =>
        callback(state);
      ipcRenderer.on("window:state", listener);
      // возвращаем функцию отписки
      return () => {
        ipcRenderer.removeListener("window:state", listener);
      };
    },
  },
};

contextBridge.exposeInMainWorld("electron", apiElectron);

export type ApiElectron = typeof apiElectron;
