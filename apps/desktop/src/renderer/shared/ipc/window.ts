import type { WindowMenuApi } from "shared/ipc/window";

export const windowMenu: WindowMenuApi = {
  minimize: () => window.electron.menu.minimize(),
  toggleMaximize: () => window.electron.menu.toggleMaximize(),
  toggleFullscreen: () => window.electron.menu.toggleFullscreen(),
  close: () => window.electron.menu.close(),
  openTimerWindow: () => window.electron.menu.openTimerWindow(),
  togglePin: () => window.electron.menu.togglePin(),
  setSize: (width: number, height: number) =>
    window.electron.menu.setSize(width, height),
  getState: () => window.electron.menu.getState(),
  onStateChange: (callback) => window.electron.menu.onStateChange(callback),
};

/** Enters fullscreen only when the window is not already in it. */
export async function enterFullscreen() {
  const { isFullScreen } = await windowMenu.getState();
  if (!isFullScreen) await windowMenu.toggleFullscreen();
}
