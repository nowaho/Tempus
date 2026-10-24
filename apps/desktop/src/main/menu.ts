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

// function for watching window state
// !call only for one window!
export function watchWindowState(win: BrowserWindow) {
  // send current state
  const send = () => {
    if (win.isDestroyed()) return;
    win.webContents.send("window:state", getWindowState(win));
  };

  // window state listeners
  win.on("maximize", send);
  win.on("unmaximize", send);
  win.on("minimize", send);
  win.on("restore", send);
  win.on("enter-full-screen", send);
  win.on("leave-full-screen", send);
}

// Show full screen and hide full screen by F11 and Escape
export function fullScreenKeymap(win: BrowserWindow) {
  win.webContents.on("before-input-event", (event, input) => {
    // check if window is destroyed and key is not down
    if (input.type !== "keyDown" || win.isDestroyed()) return;

    // toggle full screen logic
    if (input.key === "F11") {
      win.setFullScreen(!win.isFullScreen());
      event.preventDefault();
    } else if (input.key === "Escape" && win.isFullScreen()) {
      win.setFullScreen(false);
      event.preventDefault();
    }

    // send new state
    win.webContents.send("window:state", getWindowState(win));
  });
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
