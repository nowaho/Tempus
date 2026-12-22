# Claude Code

## CLI (packaged app)
```sh
claude mcp add --scope user --env ELECTRON_RUN_AS_NODE=1 --transport stdio tempus -- "C:/Program Files/Tempus/tempus.exe" "C:/Program Files/Tempus/resources/mcp/index.js"
```

## CLI (dev from repository root)
```sh
claude mcp add --scope user --transport stdio tempus -- node "apps/desktop/dist-electron/mcp/index.js"
```

## Project `.mcp.json`
Copy `.mcp.json` from this folder to the project root. For per-user installs replace `C:/Program Files/Tempus` with `%LOCALAPPDATA%/Programs/Tempus`.

Verify with `claude mcp list` or `/mcp`.
