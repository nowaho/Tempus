import type { BrowserWindow } from "electron";
import {
  fullScreenKeymap,
  registerMenuIpcHandlers,
  watchWindowState,
} from "#/features/window-controls";

export function registerIpcHandlers() {
  registerMenuIpcHandlers();
}

export function attachWindowHandlers(win: BrowserWindow) {
  fullScreenKeymap(win);
  watchWindowState(win);
}
