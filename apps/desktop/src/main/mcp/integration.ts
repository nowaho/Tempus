import path from "node:path";
import os from "node:os";
import fs from "node:fs";
import { app, ipcMain } from "electron";
import { MCP_CHANNELS } from "shared/ipc/mcp";

export function getMcpServerScriptPath(): string {
  if (app.isPackaged) {
    return path.join(process.resourcesPath, "mcp", "index.js");
  }
  return path.join(app.getAppPath(), "dist-electron", "mcp", "index.js");
}

export function getMcpServerConfig() {
  return {
    type: "local",
    command: [process.execPath, getMcpServerScriptPath()],
    environment: {
      ELECTRON_RUN_AS_NODE: "1",
    },
  };
}

function getOpenCodeConfigPath(): string {
  return path.join(os.homedir(), ".config", "opencode", "opencode.json");
}

export function registerMcpIntegrationHandlers(): void {
  ipcMain.handle(MCP_CHANNELS.connectOpenCode, () => {
    try {
      const configPath = getOpenCodeConfigPath();
      let config: Record<string, any> = {};

      if (fs.existsSync(configPath)) {
        const raw = fs.readFileSync(configPath, "utf8");
        config = JSON.parse(raw) as Record<string, any>;
      }

      config.mcp ??= {};
      config.mcp.servers ??= {};
      config.mcp.servers.tempus = getMcpServerConfig();

      fs.mkdirSync(path.dirname(configPath), { recursive: true });
      fs.writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`, "utf8");

      return { ok: true, path: configPath };
    } catch (error) {
      return {
        ok: false,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  });
}
