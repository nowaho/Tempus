import { contextBridge, ipcRenderer } from "electron";
import { WINDOW_CHANNELS, type ElectronApi, type WindowState } from "../../shared/ipc/window.js";

const apiElectron: ElectronApi = {
  menu: {
    minimize: () => ipcRenderer.send(WINDOW_CHANNELS.minimize),
    toggleMaximize: () => ipcRenderer.send(WINDOW_CHANNELS.toggleMaximize),
    close: () => ipcRenderer.send(WINDOW_CHANNELS.close),

    getState: (): Promise<WindowState> => ipcRenderer.invoke(WINDOW_CHANNELS.getState),

    onStateChange: (callback: (state: WindowState) => void) => {
      const listener = (_e: Electron.IpcRendererEvent, state: WindowState) =>
        callback(state);
      ipcRenderer.on(WINDOW_CHANNELS.state, listener);
      return () => {
        ipcRenderer.removeListener(WINDOW_CHANNELS.state, listener);
      };
    },
  },
};

contextBridge.exposeInMainWorld("electron", apiElectron);
