import path from "node:path";
import { app, BrowserWindow } from "electron";

export function createWindow(): BrowserWindow {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    backgroundColor: "#050505",
    show: false,
    frame: false,
    webPreferences: {
      preload: path.join(import.meta.dirname, "../preload/index.cjs"),
    },
  });

  win.maximize();
  win.show();

  const rendererUrl = process.env.ELECTRON_RENDERER_URL;
  if (rendererUrl) {
    void win.loadURL(rendererUrl);
  } else {
    void win.loadFile(path.join(app.getAppPath(), "dist-react/index.html"));
  }

  return win;
}
