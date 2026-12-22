export function getMcpChannelPath(): string {
  const p = (globalThis as any).process;
  const isWin = p && p.platform === "win32";
  const user =
    (p && (p.env?.USER || p.env?.USERNAME)) ||
    "user";
  if (isWin) {
    return `\\\\.\\pipe\\tempus-mcp-${user}`;
  }
  const tmp = (p && p.env?.TMPDIR) || "/tmp";
  return `${tmp}/tempus-mcp-${user}.sock`;
}

export type McpMethod = "list_sessions" | "add_session";

export interface McpRequestMessage {
  id: string;
  method: McpMethod;
  params?: any;
}

export interface McpResponseMessage {
  id: string;
  result?: any;
  error?: string;
}
