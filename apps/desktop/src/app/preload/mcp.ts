import { ipcRenderer } from "electron";
import { MCP_CHANNELS } from "shared/ipc/mcp";
import type { McpIpcApi } from "shared/ipc/mcp";

export const mcpApi: McpIpcApi = {
  onRequest: (callback) => {
    const listener = (_event: any, req: any) => callback(req);
    ipcRenderer.on(MCP_CHANNELS.request, listener);
    return () => {
      ipcRenderer.off(MCP_CHANNELS.request, listener);
    };
  },
  sendResponse: (res) => {
    ipcRenderer.send(MCP_CHANNELS.response, res);
  },
  setBackgroundMode: (enabled) => {
    ipcRenderer.send(MCP_CHANNELS.backgroundMode, enabled);
  },
  connectOpenCode: () => ipcRenderer.invoke(MCP_CHANNELS.connectOpenCode),
};
