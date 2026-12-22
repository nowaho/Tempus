# VS Code / GitHub Copilot

Config: `.vscode/mcp.json`. VS Code uses `servers`.

Use `mcp.json` from this folder. For per-user installs replace `C:/Program Files/Tempus` with `%LOCALAPPDATA%/Programs/Tempus`.

Dev from repository root:
```json
{
  "servers": {
    "tempus": {
      "type": "stdio",
      "command": "node",
      "args": ["apps/desktop/dist-electron/mcp/index.js"]
    }
  }
}
```

Start `tempus` in the VS Code MCP panel.
