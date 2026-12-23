import { app } from "electron";
import fs from "node:fs";
import path from "node:path";

/** Development runs start from a clean database on every app exit. */
export function deleteDevelopmentDatabase(): void {
  if (app.isPackaged) return;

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
