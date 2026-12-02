import { app, BrowserWindow } from "electron";
import { closeDb } from "#/shared/db";
import { seedDatabase } from "#/shared/db/seed";
import { createWindow } from "./create-window";
import { attachWindowHandlers, registerIpcHandlers } from "./ipc-handlers";

registerIpcHandlers();

function openWindow() {
  attachWindowHandlers(createWindow());
}

void app.whenReady().then(() => {
  seedDatabase();
  openWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      openWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("will-quit", () => {
  closeDb();
});
