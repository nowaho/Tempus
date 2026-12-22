# Gemini CLI

Config: `~/.gemini/settings.json` or `.gemini/settings.json`.

Use `settings.json` from this folder. For per-user installs replace `C:/Program Files/Tempus` with `%LOCALAPPDATA%/Programs/Tempus`.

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

Verify with `/mcp`.
