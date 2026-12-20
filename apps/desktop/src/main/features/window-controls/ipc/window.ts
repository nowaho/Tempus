import path from "node:path";
import { app, BrowserWindow, ipcMain } from "electron";

import { WINDOW_CHANNELS, type WindowState } from "shared/ipc/window";

// getter state of window
export function getWindowState(win: BrowserWindow): WindowState {
  return {
    isMinimized: win.isMinimized(),
    isMaximized: win.isMaximized(),
    isFullScreen: win.isFullScreen(),
    isPinned: win.isAlwaysOnTop(),
  };
}

// function for watching window state
// !call only for one window!
export function watchWindowState(win: BrowserWindow) {
  // send current state
  const send = () => {
    if (win.isDestroyed()) return;
    win.webContents.send(WINDOW_CHANNELS.state, getWindowState(win));
  };

  // window state listeners
  win.on("maximize", send);
  win.on("unmaximize", send);
  win.on("minimize", send);
  win.on("restore", send);
  win.on("enter-full-screen", send);
  win.on("leave-full-screen", send);
  win.on("always-on-top-changed", send);
}

let timerWindow: BrowserWindow | null = null;

function toggleTimerWindow() {
  if (timerWindow && !timerWindow.isDestroyed()) {
    timerWindow.close();
    return;
  }

  const win = new BrowserWindow({
    width: 260,
    height: 110,
    frame: false,
    resizable: false,
    maximizable: false,
    fullscreenable: false,
    alwaysOnTop: false,
    backgroundColor: "#050505",
    show: false,
    webPreferences: {
      preload: path.join(import.meta.dirname, "../preload/index.cjs"),
    },
  });

  timerWindow = win;
  win.on("closed", () => {
    if (timerWindow === win) timerWindow = null;
  });
  watchWindowState(win);
  win.once("ready-to-show", () => win.show());

  const rendererUrl = process.env.ELECTRON_RENDERER_URL;
  if (rendererUrl) {
    const url = new URL(rendererUrl);
    url.searchParams.set("window", "timer");
    void win.loadURL(url.toString());
  } else {
    void win.loadFile(path.join(app.getAppPath(), "dist-react/index.html"), {
      query: { window: "timer" },
    });
  }
}

function toggleFullscreen(win: BrowserWindow) {
  win.setFullScreen(!win.isFullScreen());
}

// Show full screen and hide full screen by F11 and Escape
export function fullScreenKeymap(win: BrowserWindow) {
  win.webContents.on("before-input-event", (event, input) => {
    // check if window is destroyed and key is not down
    if (input.type !== "keyDown" || win.isDestroyed()) return;

    // toggle full screen logic
    if (input.key === "F11") {
      toggleFullscreen(win);
      event.preventDefault();
    } else if (input.key === "Escape" && win.isFullScreen()) {
      win.setFullScreen(false);
      event.preventDefault();
    }
  });
}

// register window state handlers like minimize, toggleMaximize, close
export function registerMenuIpcHandlers() {
  ipcMain.on(WINDOW_CHANNELS.minimize, (e) => {
    BrowserWindow.fromWebContents(e.sender)?.minimize();
  });

  ipcMain.on(WINDOW_CHANNELS.toggleMaximize, (e) => {
    const win = BrowserWindow.fromWebContents(e.sender);
    if (!win) return;
    if (win.isMaximized()) win.unmaximize();
    else win.maximize();
  });

  ipcMain.handle(WINDOW_CHANNELS.toggleFullscreen, (event) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (!win) throw new Error("Window not found");
    toggleFullscreen(win);
  });

  ipcMain.on(WINDOW_CHANNELS.close, (e) => {
    BrowserWindow.fromWebContents(e.sender)?.close();
  });

  ipcMain.on(WINDOW_CHANNELS.openTimerWindow, () => {
    toggleTimerWindow();
  });

  ipcMain.on(WINDOW_CHANNELS.togglePin, (e) => {
    const win = BrowserWindow.fromWebContents(e.sender);
    if (!win) return;
    win.setAlwaysOnTop(!win.isAlwaysOnTop());
  });

  ipcMain.on(
    WINDOW_CHANNELS.setSize,
    (e, width: unknown, height: unknown) => {
      const win = BrowserWindow.fromWebContents(e.sender);
      if (!win || typeof width !== "number" || typeof height !== "number") return;
      if (!Number.isFinite(width) || !Number.isFinite(height)) return;
      win.setSize(
        Math.max(60, Math.round(width)),
        Math.max(40, Math.round(height)),
      );
    },
  );

  ipcMain.handle(WINDOW_CHANNELS.getState, (e): WindowState => {
    const win = BrowserWindow.fromWebContents(e.sender);
    if (!win) throw new Error("Window not found");
    return getWindowState(win);
  });
}
