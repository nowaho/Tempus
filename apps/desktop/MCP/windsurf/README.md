# Windsurf

Config: `~/.codeium/windsurf/mcp_config.json`.

Use `mcp_config.json` from this folder. For per-user installs replace `C:/Program Files/Tempus` with `%LOCALAPPDATA%/Programs/Tempus`.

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

Reload Windsurf MCP servers after editing.
