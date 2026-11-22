import { app, BrowserWindow } from "electron";
import path from "path";
import { fileURLToPath } from "node:url";
import {
  fullScreenKeymap,
  registerMenuIpcHandlers,
  watchWindowState,
} from "../../main/features/window-controls/index.js";

registerMenuIpcHandlers();

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    backgroundColor: "#000",
    show: false,
    frame: false,
    webPreferences: {
      preload: fileURLToPath(new URL("../preload/index.cjs", import.meta.url)),
    },
  });
  win.maximize()
  win.show()
  if (process.env.NODE_ENV === "development") {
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
