export const MCP_CHANNELS = {
  request: "mcp:request",
  response: "mcp:response",
  backgroundMode: "mcp:setBackgroundMode",
  connectOpenCode: "mcp:connectOpenCode",
} as const;

export interface McpIpcApi {
  onRequest: (callback: (req: any) => void) => () => void;
  sendResponse: (res: any) => void;
  setBackgroundMode: (enabled: boolean) => void;
  connectOpenCode: () => Promise<{
    ok: boolean;
    path?: string;
    error?: string;
  }>;
}
