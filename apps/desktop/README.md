# Tempus (Desktop App)

Electron application (offline-first) with MCP (Model Context Protocol) support for local AI agents.

## MCP Integration

Local AI agents can interact with Tempus sessions using MCP over stdio (connecting via local named pipe on Windows or Unix socket on macOS/Linux).

### Available MCP Tools
- `list_sessions`: List all focus sessions.
- `add_session`: Create a new focus session (with input validation matching the app form).

### How to Connect an AI Agent

#### OpenCode (one click)
Open **Settings → MCP Agent** and click **Connect to OpenCode**. Tempus writes the local MCP server entry into `~/.config/opencode/opencode.json`.

Or add it manually:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "tempus": {
        "type": "local",
        "command": ["path/to/tempus.exe", "path/to/resources/mcp/index.js"],
        "environment": {
          "ELECTRON_RUN_AS_NODE": "1"
        }
      }
    }
  }
}
```

#### Other MCP clients (development / source)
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

#### Packaged app without Node.js installed
Use the app executable with `ELECTRON_RUN_AS_NODE=1` (the RunAsNode fuse must not be disabled):

```json
{
  "mcpServers": {
    "tempus": {
      "command": "path/to/tempus.exe",
      "args": ["path/to/resources/mcp/index.js"],
      "env": {
        "ELECTRON_RUN_AS_NODE": "1"
      }
    }
  }
}
```

### Requirements & Behavior
- Tempus must be running for MCP requests to work.
- Enable **Settings → MCP Agent → Background MCP** to keep Tempus running in the background when all windows are closed.
- Sessions created via MCP instantly appear in the UI and sync offline-first.
