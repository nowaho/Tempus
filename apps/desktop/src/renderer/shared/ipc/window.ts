import type { WindowMenuApi } from "shared/ipc/window";

export const windowMenu: WindowMenuApi = {
  minimize: () => window.electron.menu.minimize(),
  toggleMaximize: () => window.electron.menu.toggleMaximize(),
  toggleFullscreen: () => window.electron.menu.toggleFullscreen(),
  close: () => window.electron.menu.close(),
  getState: () => window.electron.menu.getState(),
  onStateChange: (callback) => window.electron.menu.onStateChange(callback),
};
