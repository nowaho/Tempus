import net from "node:net";
import fs from "node:fs";
import { ipcMain } from "electron";
import { getMcpChannelPath } from "shared/mcp";
import type { McpRequestMessage, McpResponseMessage } from "shared/mcp";
import { MCP_CHANNELS } from "shared/ipc/mcp";
import { getAllSessions, createSession } from "#/entities/session/model/repository";
import { registerMcpIntegrationHandlers } from "./integration";

let mcpServer: net.Server | null = null;
let backgroundMcpEnabled = false;

export function getBackgroundMcpEnabled(): boolean {
  return backgroundMcpEnabled;
}

export function startMcpServer(): void {
  const channelPath = getMcpChannelPath();

  if (process.platform !== "win32") {
    try {
      if (fs.existsSync(channelPath)) {
        fs.unlinkSync(channelPath);
      }
    } catch (err) {
      console.error("Failed to remove old Unix socket:", err);
    }
  }

  mcpServer = net.createServer((socket) => {
    let buffer = "";

    socket.on("data", async (data) => {
      buffer += data.toString("utf8");
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? ""; // keep incomplete line

      for (const line of lines) {
        if (!line.trim()) continue;
        try {
          const req = JSON.parse(line) as McpRequestMessage;
          const res = await handleClientRequest(req);
          socket.write(JSON.stringify(res) + "\n");
        } catch (err) {
          socket.write(
            JSON.stringify({
              error: err instanceof Error ? err.message : String(err),
            }) + "\n",
          );
        }
      }
    });

    socket.on("error", (err) => {
      console.error("MCP socket error:", err);
    });
  });

  mcpServer.listen(channelPath, () => {
    console.log("MCP IPC server listening on:", channelPath);
    if (process.platform !== "win32") {
      try {
        fs.chmodSync(channelPath, 0o600);
      } catch (e) {
        console.error("Failed to set socket permissions:", e);
      }
    }
  });

  mcpServer.on("error", (err) => {
    console.error("MCP server error:", err);
  });

  ipcMain.on(MCP_CHANNELS.backgroundMode, (_event, enabled: boolean) => {
    backgroundMcpEnabled = Boolean(enabled);
  });

  registerMcpIntegrationHandlers();
}

async function handleClientRequest(
  req: McpRequestMessage,
): Promise<McpResponseMessage> {
  try {
    let result: any = null;
    if (req.method === "list_sessions") {
      const paged = getAllSessions();
      result = paged.items;
    } else if (req.method === "add_session") {
      result = createSession(req.params);
    } else {
      throw new Error(`Unknown MCP method: ${req.method}`);
    }
    return { id: req.id, result };
  } catch (error) {
    return {
      id: req.id,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}
