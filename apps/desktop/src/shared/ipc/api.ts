import type { DbApi } from "./db";
import type { WindowMenuApi } from "./window";
import type { McpIpcApi } from "./mcp";

export interface ElectronApi {
  menu: WindowMenuApi;
  db: DbApi;
  mcp: McpIpcApi;
}
