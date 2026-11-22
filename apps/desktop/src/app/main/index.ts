import { app, BrowserWindow } from "electron";
import path from "node:path";
import {
  fullScreenKeymap,
  registerMenuIpcHandlers,
  watchWindowState,
} from "#/features/window-controls";

registerMenuIpcHandlers();

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    backgroundColor: "#000",
    show: false,
    frame: false,
    webPreferences: {
      preload: path.join(import.meta.dirname, "../preload/index.cjs"),
    },
  });
  win.maximize()
  win.show()
  if (process.env['ELECTRON_RENDERER_URL']) {
    void win.loadURL(process.env['ELECTRON_RENDERER_URL']);
  } else {
    void win.loadFile(path.join(app.getAppPath(), "dist-react/index.html"));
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
