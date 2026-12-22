import { app, BrowserWindow } from "electron";
import { closeDb } from "#/shared/db";
import { seedDatabase } from "#/shared/db/seed";
import { createWindow } from "./create-window";
import { attachWindowHandlers, registerIpcHandlers } from "./ipc-handlers";
import { getBackgroundMcpEnabled, startMcpServer } from "#/mcp/server";
import path from "node:path";
import fs from "node:fs";

registerIpcHandlers();

function openWindow() {
  attachWindowHandlers(createWindow());
}

void app.whenReady().then(() => {
  seedDatabase();
  startMcpServer();
  openWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      openWindow();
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
