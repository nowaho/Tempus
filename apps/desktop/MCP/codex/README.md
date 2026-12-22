# Codex CLI / IDE / ChatGPT Desktop

Config: `~/.codex/config.toml` or project `.codex/config.toml`.

Packaged app:
```toml
[mcp_servers.tempus]
command = "C:/Program Files/Tempus/tempus.exe"
args = ["C:/Program Files/Tempus/resources/mcp/index.js"]

[mcp_servers.tempus.env]
ELECTRON_RUN_AS_NODE = "1"
```

Dev from repository root:
```toml
[mcp_servers.tempus]
command = "node"
args = ["apps/desktop/dist-electron/mcp/index.js"]
cwd = "."
```

Verify with `codex mcp list` or `/mcp`.
