import type { BrowserWindow } from "electron";
import { registerActivityIpcHandlers } from "#/entities/activity";
import { registerSessionIpcHandlers } from "#/entities/session";
import {
  fullScreenKeymap,
  registerMenuIpcHandlers,
  watchWindowState,
} from "#/features/window-controls";

export function registerIpcHandlers() {
  registerMenuIpcHandlers();
  registerActivityIpcHandlers();
  registerSessionIpcHandlers();
}

export function attachWindowHandlers(win: BrowserWindow) {
  fullScreenKeymap(win);
  watchWindowState(win);
}
