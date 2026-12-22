import { useEffect } from "react";
import { usePreference } from "@/shared/model/preferences";
import { sessionApi } from "@/entities/Session";

export function McpSyncProvider() {
  const [backgroundMcp] = usePreference("mcp", "backgroundMcp");

  useEffect(() => {
    window.electron?.mcp?.setBackgroundMode(backgroundMcp);
  }, [backgroundMcp]);

  useEffect(() => {
    if (!window.electron?.mcp) return;

    const unsubscribe = window.electron.mcp.onRequest(async (req) => {
      try {
        let result: any = null;
        if (req.method === "list_sessions") {
          const paged = await sessionApi.getAll();
          result = paged.items;
        } else if (req.method === "add_session") {
          result = await sessionApi.create(req.params);
        } else {
          throw new Error(`Unknown MCP method: ${req.method}`);
        }
        window.electron.mcp.sendResponse({ id: req.id, result });
      } catch (error) {
        window.electron.mcp.sendResponse({
          id: req.id,
          error: error instanceof Error ? error.message : String(error),
        });
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return null;
}
