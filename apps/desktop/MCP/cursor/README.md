# Cursor

Config: `.cursor/mcp.json` or `~/.cursor/mcp.json`.

Use `mcp.json` from this folder. For per-user installs replace `C:/Program Files/Tempus` with `%LOCALAPPDATA%/Programs/Tempus`.

Dev from repository root:
```json
{
  "mcpServers": {
    "tempus": {
      "command": "node",
      "args": ["apps/desktop/dist-electron/mcp/index.js"]
    }
  }
}
```

Enable `tempus` in Cursor Settings → MCP.
