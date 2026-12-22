# OpenCode

OpenCode V2 uses `mcp.servers` with `type: "local"`.

## Automatic setup
Open Tempus → **Settings → MCP Agent → Connect to OpenCode**.
This writes `tempus` into `~/.config/opencode/opencode.json` using the installed app path.

## Manual config
Project: `opencode.json` or `.opencode/opencode.json`
Desktop app config: `apps/desktop/opencode.json` (self-contained inside the desktop app folder)
Global: `~/.config/opencode/opencode.json`

See `opencode.json` in this folder. Dev config uses `apps/desktop/dist-electron/mcp/index.js` from repository root.

## Verify
- `opencode mcp list`
- `/mcps` inside OpenCode
