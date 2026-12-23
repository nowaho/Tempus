import type { BrowserWindow } from "electron";
import { createWindow } from "./create-window";
import { attachWindowHandlers } from "./ipc-handlers";

let mainWindow: BrowserWindow | null = null;

/** Show and focus the existing main window, restoring it if minimized. */
export function focusMainWindow(window: BrowserWindow): void {
  if (window.isMinimized()) window.restore();
  window.show();
  window.focus();
}

/**
 * Return the main window, creating it when there is none yet or when the
 * previous one was closed while the process stayed alive in background mode.
 */
export function openMainWindow(): BrowserWindow {
  if (mainWindow && !mainWindow.isDestroyed()) {
    focusMainWindow(mainWindow);
    return mainWindow;
  }

  const window = createWindow();
  mainWindow = window;
  window.on("closed", () => {
    if (mainWindow === window) mainWindow = null;
  });
  attachWindowHandlers(window);
  return window;
}
