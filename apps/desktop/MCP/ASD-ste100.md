# Tempus MCP — Full Guide (ASD_ste100)

This document describes how to connect local AI agents to Tempus via MCP on any Windows computer without personal paths.

## 1. What MCP in Tempus does
Tempus exposes a local MCP server over stdio with two tools:

| Tool | Purpose |
|---|---|
| `list_sessions` | Returns all focus sessions |
| `add_session` | Creates a focus session with the same validations as the app form |

Architecture:
```text
AI Agent <-> stdio <-> MCP script <-> local IPC channel <-> Tempus main process <-> SQLite
```

The local channel is:
- Windows: named pipe `\\.\pipe\tempus-mcp-<username>`
- macOS/Linux: Unix socket `/tmp/tempus-mcp-<username>.sock`

No HTTP server and no network ports are used.

## 2. Default paths (no personal paths)
### Packaged app on Windows
The installer places Tempus in the standard Windows application directory:

```text
C:/Program Files/Tempus/tempus.exe
C:/Program Files/Tempus/resources/mcp/index.js
```

If Tempus was installed for the current user only, the path can be:

```text
%LOCALAPPDATA%\Programs\Tempus\tempus.exe
%LOCALAPPDATA%\Programs\Tempus\resources\mcp\index.js
```

Use the installation directory chosen by the installer. The MCP script is always at:

```text
<INSTALL_DIR>/resources/mcp/index.js
```

### Development from this repository
Run commands from the repository root. The MCP bundle is built to:

```text
apps/desktop/dist-electron/mcp/index.js
```

Build it with:
```sh
cd apps/desktop
npm run build
```

### macOS / Linux packaged app
```text
macOS: /Applications/Tempus.app/Contents/MacOS/Tempus
       /Applications/Tempus.app/Contents/Resources/mcp/index.js

Linux AppImage: <path-to-AppImage>/resources/mcp/index.js
```

## 3. Launch modes for agent configs
### A. Packaged app (no Node.js required)
Use Electron's Node mode:

```json
{
  "command": "C:/Program Files/Tempus/tempus.exe",
  "args": ["C:/Program Files/Tempus/resources/mcp/index.js"],
  "env": {
    "ELECTRON_RUN_AS_NODE": "1"
  }
}
```

The Electron `RunAsNode` fuse must remain enabled.

### B. Development with Node.js
From the repository root:

```json
{
  "command": "node",
  "args": ["apps/desktop/dist-electron/mcp/index.js"]
}
```

If the agent config does not support a working directory, use the absolute repository path, for example:

```text
<REPO_ROOT>/apps/desktop/dist-electron/mcp/index.js
```

## 4. Prerequisites
1. Start Tempus before an agent calls the tools.
2. For background use after closing all windows, enable:
   **Settings → MCP Agent → Background MCP**
3. If Tempus is closed, the MCP script returns a clear error without crashing:
   `Application is closed. Please start Tempus first.`
4. Each request has a timeout of 10 seconds.

## 5. Agent configuration folders
Each agent has its own folder with a README and example config:

```text
MCP/
├── README.md
├── ASD_ste100.md
├── opencode/
│   ├── README.md
│   └── opencode.json
├── codex/
│   ├── README.md
│   └── config.toml
├── claude-code/
│   ├── README.md
│   └── .mcp.json
├── claude-desktop/
│   ├── README.md
│   └── claude_desktop_config.json
├── cursor/
│   ├── README.md
│   └── mcp.json
├── vscode/
│   ├── README.md
│   └── mcp.json
├── windsurf/
│   ├── README.md
│   └── mcp_config.json
└── gemini-cli/
    ├── README.md
    └── settings.json
```

## 6. OpenCode
Config file: `opencode.json` or `.opencode/opencode.json`.
Global config: `~/.config/opencode/opencode.json`.

Format (V2 uses `mcp.servers`):
```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "tempus": {
        "type": "local",
        "command": ["C:/Program Files/Tempus/tempus.exe", "C:/Program Files/Tempus/resources/mcp/index.js"],
        "environment": {
          "ELECTRON_RUN_AS_NODE": "1"
        }
      }
    }
  }
}
```

Dev alternative:
```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "tempus": {
        "type": "local",
        "command": ["node", "apps/desktop/dist-electron/mcp/index.js"],
        "cwd": "."
      }
    }
  }
}
```

The app can also configure it automatically:
**Settings → MCP Agent → Connect to OpenCode**

Verify: `opencode mcp list` or `/mcps` inside OpenCode.

## 7. Codex CLI / IDE / ChatGPT Desktop
Config file: `~/.codex/config.toml` or project `.codex/config.toml`.

Packaged app:
```toml
[mcp_servers.tempus]
command = "C:/Program Files/Tempus/tempus.exe"
args = ["C:/Program Files/Tempus/resources/mcp/index.js"]

[mcp_servers.tempus.env]
ELECTRON_RUN_AS_NODE = "1"
```

Dev:
```toml
[mcp_servers.tempus]
command = "node"
args = ["apps/desktop/dist-electron/mcp/index.js"]
cwd = "."
```

Verify: `codex mcp list` or `/mcp`.

## 8. Claude Code
CLI, packaged app:
```sh
claude mcp add --scope user --env ELECTRON_RUN_AS_NODE=1 --transport stdio tempus -- "C:/Program Files/Tempus/tempus.exe" "C:/Program Files/Tempus/resources/mcp/index.js"
```

CLI, dev from repository root:
```sh
claude mcp add --scope user --transport stdio tempus -- node "apps/desktop/dist-electron/mcp/index.js"
```

Project `.mcp.json`:
```json
{
  "mcpServers": {
    "tempus": {
      "type": "stdio",
      "command": "node",
      "args": ["apps/desktop/dist-electron/mcp/index.js"]
    }
  }
}
```

Verify: `claude mcp list` or `/mcp`.

## 9. Claude Desktop
Config file:
- Windows: `%APPDATA%\Claude\claude_desktop_config.json`
- macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "tempus": {
      "command": "C:/Program Files/Tempus/tempus.exe",
      "args": ["C:/Program Files/Tempus/resources/mcp/index.js"],
      "env": {
        "ELECTRON_RUN_AS_NODE": "1"
      }
    }
  }
}
```

Restart Claude Desktop after editing.

## 10. Cursor
Config: `.cursor/mcp.json` or `~/.cursor/mcp.json`.

```json
{
  "mcpServers": {
    "tempus": {
      "command": "C:/Program Files/Tempus/tempus.exe",
      "args": ["C:/Program Files/Tempus/resources/mcp/index.js"],
      "env": {
        "ELECTRON_RUN_AS_NODE": "1"
      }
    }
  }
}
```

Enable `tempus` in Cursor Settings → MCP.

## 11. VS Code / GitHub Copilot
Config: `.vscode/mcp.json`. VS Code uses `servers`, not `mcpServers`.

```json
{
  "servers": {
    "tempus": {
      "type": "stdio",
      "command": "C:/Program Files/Tempus/tempus.exe",
      "args": ["C:/Program Files/Tempus/resources/mcp/index.js"],
      "env": {
        "ELECTRON_RUN_AS_NODE": "1"
      }
    }
  }
}
```

## 12. Windsurf
Config: `~/.codeium/windsurf/mcp_config.json`.

```json
{
  "mcpServers": {
    "tempus": {
      "command": "C:/Program Files/Tempus/tempus.exe",
      "args": ["C:/Program Files/Tempus/resources/mcp/index.js"],
      "env": {
        "ELECTRON_RUN_AS_NODE": "1"
      }
    }
  }
}
```

## 13. Gemini CLI
Config: `~/.gemini/settings.json` or `.gemini/settings.json`.

```json
{
  "mcpServers": {
    "tempus": {
      "command": "C:/Program Files/Tempus/tempus.exe",
      "args": ["C:/Program Files/Tempus/resources/mcp/index.js"],
      "env": {
        "ELECTRON_RUN_AS_NODE": "1"
      }
    }
  }
}
```

Verify with `/mcp`.

## 14. Other agents
Any agent that supports MCP stdio uses the same generic shape:

```json
{
  "mcpServers": {
    "tempus": {
      "command": "C:/Program Files/Tempus/tempus.exe",
      "args": ["C:/Program Files/Tempus/resources/mcp/index.js"],
      "env": {
        "ELECTRON_RUN_AS_NODE": "1"
      }
    }
  }
}
```

Note: some clients use a different top-level key:
- OpenCode: `mcp.servers.<name>`
- VS Code: `servers.<name>`
- Most others: `mcpServers.<name>`

## 15. Troubleshooting
- **Application is closed** → start Tempus, or enable Background MCP and restart it.
- **Unknown tool / server not listed** → check the config file location and restart/reload the agent.
- **MCP script starts but tool call fails** → verify the Tempus process is running and the channel exists.
- **Packaged app cannot run script** → ensure the `RunAsNode` fuse is enabled and `ELECTRON_RUN_AS_NODE=1` is passed.
- **No Node.js installed** → always use the `tempus.exe` + `ELECTRON_RUN_AS_NODE=1` mode.
