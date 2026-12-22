# Claude Desktop

Config file:
- Windows: `%APPDATA%\Claude\claude_desktop_config.json`
- macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`

Use `claude_desktop_config.json` from this folder. For per-user installs replace `C:/Program Files/Tempus` with `%LOCALAPPDATA%/Programs/Tempus`.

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

Restart Claude Desktop after editing.
