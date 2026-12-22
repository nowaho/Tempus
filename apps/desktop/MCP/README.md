# Tempus MCP — Agent Integration

Full guide: [ASD_ste100.md](ASD-ste100.md)

## Tools
- `list_sessions`
- `add_session`

## Default Windows packaged paths
```text
C:/Program Files/Tempus/tempus.exe
C:/Program Files/Tempus/resources/mcp/index.js
```
For per-user installs use `%LOCALAPPDATA%\Programs\Tempus\...`.

## Dev path (from repository root)
```text
node apps/desktop/dist-electron/mcp/index.js
```

## Agent folders
- `opencode/` — OpenCode V2 (`mcp.servers`)
- `codex/` — Codex CLI / IDE / ChatGPT Desktop (`~/.codex/config.toml`)
- `claude-code/` — Claude Code (`.mcp.json` / `claude mcp add`)
- `claude-desktop/` — Claude Desktop (`claude_desktop_config.json`)
- `cursor/` — Cursor (`.cursor/mcp.json`)
- `vscode/` — VS Code / Copilot (`.vscode/mcp.json`)
- `windsurf/` — Windsurf (`mcp_config.json`)
- `gemini-cli/` — Gemini CLI (`settings.json`)
