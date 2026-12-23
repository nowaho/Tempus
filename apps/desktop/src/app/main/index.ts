import { app, BrowserWindow } from "electron";
import { getBackgroundMcpEnabled, startMcpServer } from "#/mcp/server";
import { closeDb } from "#/shared/db";
import { seedDatabase } from "#/shared/db/seed";
import { deleteDevelopmentDatabase } from "./development-database";
import { registerIpcHandlers } from "./ipc-handlers";
import { openMainWindow } from "./main-window";

/**
 * Main-process composition root: the single place where database, MCP, IPC,
 * windows, and the Electron app lifecycle are connected.
 *
 * Tempus must run as a single Electron instance.
 *
 * Problem this solves: when a second copy of the app was launched, both
 * processes opened the same SQLite database (`tempus.db`) and tried to own the
 * same MCP IPC channel. On Unix the second process could unlink and take over
 * the socket; concurrent writes could hit SQLite locks; and in development the
 * second copy's shutdown could delete the database while the first was still
 * running.
 *
 * With the single-instance lock, the secondary process exits immediately and
 * the primary one handles `second-instance` by reopening/focusing its window.
 * This also covers background MCP mode, where the process stays alive after
 * the window is closed and the next launch should bring the window back.
 */

/** Register everything that only the primary instance is allowed to own. */
function registerPrimaryInstanceLifecycle(): void {
  registerIpcHandlers();

  // A second launch exits immediately, but Electron notifies the primary
  // instance. Reopen/focus its window so the user still sees the app.
  app.on("second-instance", () => {
    if (!app.isReady()) return;
    openMainWindow();
  });

  // macOS dock activation opens a window when none are left.
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      openMainWindow();
    }
  });

  app.on("window-all-closed", () => {
    if (!getBackgroundMcpEnabled() && process.platform !== "darwin") {
      app.quit();
    }
  });

  app.on("will-quit", () => {
    closeDb();
    deleteDevelopmentDatabase();
  });
}

if (!app.requestSingleInstanceLock()) {
  // Secondary launch: let the primary instance handle the window and exit.
  app.quit();
} else {
  registerPrimaryInstanceLifecycle();

  void app.whenReady().then(() => {
    seedDatabase();
    startMcpServer();
    openMainWindow();
  });
}
