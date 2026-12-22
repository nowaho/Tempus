import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import * as z from "zod";
import net from "node:net";
import crypto from "node:crypto";
import { getMcpChannelPath, McpRequestMessage, McpResponseMessage } from "../shared/mcp/index.js";

function callApp(method: string, params?: any): Promise<any> {
  return new Promise((resolve, reject) => {
    const channelPath = getMcpChannelPath();
    const socket = net.connect(channelPath);
    const id = crypto.randomUUID();
    let buffer = "";

    const timer = setTimeout(() => {
      socket.destroy();
      reject(new Error("Application is closed or not responding (timeout)."));
    }, 10000);

    socket.on("connect", () => {
      const req: McpRequestMessage = { id, method, params };
      socket.write(JSON.stringify(req) + "\n");
    });

    socket.on("data", (data) => {
      buffer += data.toString("utf8");
      const lines = buffer.split("\n");
      for (const line of lines) {
        if (!line.trim()) continue;
        try {
          const res = JSON.parse(line) as McpResponseMessage;
          if (res.id === id) {
            clearTimeout(timer);
            socket.destroy();
            if (res.error) {
              reject(new Error(res.error));
            } else {
              resolve(res.result);
            }
            return;
          }
        } catch (e) {}
      }
    });

    socket.on("error", (_err) => {
      clearTimeout(timer);
      socket.destroy();
      reject(new Error("Application is closed. Please start Tempus first."));
    });
  });
}

function parseLocalDateTime(dateStr: string, timeStr: string): number {
  const [year, month, day] = dateStr.split("-").map(Number);
  const [hour, minute] = timeStr.split(":").map(Number);
  return new Date(year, month - 1, day, hour, minute, 0, 0).getTime();
}

function createServer(): McpServer {
  const server = new McpServer({ name: "tempus-mcp", version: "1.0.0" });

  server.registerTool(
    "list_sessions",
    {
      description: "List all focus sessions in Tempus",
      inputSchema: z.object({}),
    },
    async () => {
      try {
        const sessions = await callApp("list_sessions");
        return {
          content: [{ type: "text", text: JSON.stringify(sessions, null, 2) }],
        };
      } catch (err) {
        return {
          content: [{ type: "text", text: `Error: ${err instanceof Error ? err.message : String(err)}` }],
          isError: true,
        };
      }
    }
  );

  server.registerTool(
    "add_session",
    {
      description: "Create a new focus session with date/time fields and validations like the app form",
      inputSchema: z.object({
        activityId: z.string().nullable().optional().describe("Activity ID or null/empty"),
        title: z.string().describe("Session title"),
        description: z.string().optional().describe("Session description"),
        startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Start date format YYYY-MM-DD"),
        startTime: z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/, "Start time format HH:mm"),
        endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "End date format YYYY-MM-DD"),
        endTime: z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/, "End time format HH:mm"),
      }),
    },
    async ({ activityId, title, description, startDate, startTime, endDate, endTime }) => {
      try {
        const startedAt = parseLocalDateTime(startDate, startTime);
        const endedAt = parseLocalDateTime(endDate, endTime);

        if (endedAt <= startedAt) {
          return {
            content: [{ type: "text", text: "Validation error: End time must be after start time." }],
            isError: true,
          };
        }
        if (endedAt > Date.now()) {
          return {
            content: [{ type: "text", text: "Validation error: End time cannot be in the future." }],
            isError: true,
          };
        }

        const dto = {
          activityId: activityId || null,
          title: title || "Untitled session",
          description: description || undefined,
          startedAt,
          endedAt,
        };

        const created = await callApp("add_session", dto);
        return {
          content: [{ type: "text", text: `Session created successfully:\n${JSON.stringify(created, null, 2)}` }],
        };
      } catch (err) {
        return {
          content: [{ type: "text", text: `Error: ${err instanceof Error ? err.message : String(err)}` }],
          isError: true,
        };
      }
    }
  );

  return server;
}

void serveStdio(createServer);
console.error("Tempus MCP server running on stdio");
