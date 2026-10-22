const electron = require("electron");
const { ipcRenderer, contextBridge } = electron;

const apiElectron = {
  menu: {
    minimize: () => ipcRenderer.send("window:minimize"),
    toggleMaximize: () => ipcRenderer.send("window:toggleMaximize"),
    close: () => ipcRenderer.send("window:close"),
  },
};

contextBridge.exposeInMainWorld("electron", apiElectron);

export type ApiElectron = typeof apiElectron;
