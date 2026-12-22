import { app, BrowserWindow } from "electron";
import { closeDb } from "#/shared/db";
import { seedDatabase } from "#/shared/db/seed";
import { createWindow } from "./create-window";
import { attachWindowHandlers, registerIpcHandlers } from "./ipc-handlers";
import { getBackgroundMcpEnabled, startMcpServer } from "#/mcp/server";
import path from "node:path";
import fs from "node:fs";

const gotTheLock = app.requestSingleInstanceLock();
let mainWindow: BrowserWindow | null = null;

function openMainWindow(): BrowserWindow {
  if (mainWindow && !mainWindow.isDestroyed()) {
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.show();
    mainWindow.focus();
    return mainWindow;
  }

  const win = createWindow();
  mainWindow = win;
  win.on("closed", () => {
    if (mainWindow === win) mainWindow = null;
  });
  attachWindowHandlers(win);
  return win;
}

if (!gotTheLock) {
  // Another instance already owns the database and the MCP channel. It receives
  // `second-instance` and opens/focuses its window, so this copy exits.
  app.quit();
} else {
  registerIpcHandlers();

  app.on("second-instance", () => {
    if (!app.isReady()) return;
    openMainWindow();
  });

  void app.whenReady().then(() => {
    seedDatabase();
    startMcpServer();
    openMainWindow();

    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        openMainWindow();
      }
    });
  });

  app.on("window-all-closed", () => {
    if (!getBackgroundMcpEnabled() && process.platform !== "darwin") {
      app.quit();
    }
  });

  app.on("will-quit", () => {
    closeDb();
    // In development mode, delete the database file on app quit
    // to ensure fresh data on next run
    if (!app.isPackaged) {
      const dbPath = path.join(app.getPath("userData"), "tempus.db");
      try {
        if (fs.existsSync(dbPath)) {
          fs.unlinkSync(dbPath);
          console.log("Development: Database deleted on app quit:", dbPath);
        }
      } catch (error) {
        console.error("Failed to delete database:", error);
      }
    }
  });
}
