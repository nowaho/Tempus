import { app, BrowserWindow } from "electron";
import path from "path";
import { isDev } from "./util.js";
import { getPreloadPath } from "./pathResoler.js";
import {
  fullScreenKeymap,
  registerMenuIpcHandlers,
  watchWindowState,
} from "./menu.js";

registerMenuIpcHandlers();

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    backgroundColor: "#000",
    show: false,
    frame: false,
    webPreferences: {
      preload: getPreloadPath(),
    },
  });
  win.maximize()
  win.show()
  if (isDev()) {
    win.loadURL("http://localhost:5123");
  } else {
    win.loadFile(path.join(app.getAppPath(), "/dist-react/index.html"));
  }

  fullScreenKeymap(win);
  watchWindowState(win);
};


app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
