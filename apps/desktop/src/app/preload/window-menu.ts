import { ipcRenderer, type IpcRendererEvent } from "electron";
import {
  WINDOW_CHANNELS,
  type WindowMenuApi,
  type WindowState,
} from "shared/ipc/window";

export const windowMenu: WindowMenuApi = {
  minimize: () => ipcRenderer.send(WINDOW_CHANNELS.minimize),
  toggleMaximize: () => ipcRenderer.send(WINDOW_CHANNELS.toggleMaximize),
  toggleFullscreen: () => ipcRenderer.invoke(WINDOW_CHANNELS.toggleFullscreen),
  close: () => ipcRenderer.send(WINDOW_CHANNELS.close),
  openTimerWindow: () => ipcRenderer.send(WINDOW_CHANNELS.openTimerWindow),
  togglePin: () => ipcRenderer.send(WINDOW_CHANNELS.togglePin),
  setSize: (width: number, height: number) =>
    ipcRenderer.send(WINDOW_CHANNELS.setSize, width, height),
  getState: () => ipcRenderer.invoke(WINDOW_CHANNELS.getState),
  onStateChange: (callback) => {
    const listener = (_event: IpcRendererEvent, state: WindowState) =>
      callback(state);
    ipcRenderer.on(WINDOW_CHANNELS.state, listener);
    return () => {
      ipcRenderer.removeListener(WINDOW_CHANNELS.state, listener);
    };
  },
};
