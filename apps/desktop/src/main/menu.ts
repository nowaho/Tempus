import { BrowserWindow, ipcMain } from "electron";

export interface WindowState {
  isMinimized: boolean;
  isMaximized: boolean;
  isFullScreen: boolean;
}
// getter state of window
export function getWindowState(win: BrowserWindow) {
  return {
    isMinimized: win.isMinimized(),
    isMaximized: win.isMaximized(),
    isFullScreen: win.isFullScreen(),
  };
}
// !call only for one window!
export function watchWindowState(win: BrowserWindow) {
  const send = () => {
    if (win.isDestroyed()) return;
    win.webContents.send("window:state", getWindowState(win));
  };

  win.on("maximize", send);
  win.on("unmaximize", send);
  win.on("minimize", send);
  win.on("restore", send);
  win.on("enter-full-screen", send);
  win.on("leave-full-screen", send);
}

// register window state handlers like minimize, toggleMaximize, close

export function registerMenuIpcHandlers() {
  ipcMain.on("window:minimize", (e) => {
    BrowserWindow.fromWebContents(e.sender)?.minimize();
  });

  ipcMain.on("window:toggleMaximize", (e) => {
    const win = BrowserWindow.fromWebContents(e.sender);
    if (!win) return;
    if (win.isMaximized()) win.unmaximize();
    else win.maximize();
  });

  ipcMain.on("window:close", (e) => {
    BrowserWindow.fromWebContents(e.sender)?.close();
  });

  ipcMain.handle("window:getState", (e): WindowState => {
    const win = BrowserWindow.fromWebContents(e.sender);
    if (!win) throw new Error("Window not found");
    return getWindowState(win);
  });
}
