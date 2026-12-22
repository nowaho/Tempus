import { useState } from "react";
import { SettingsSwitch } from "@/features/settings";
import { Button, PreferenceRow } from "@/shared/ui";

export function McpPreference() {
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleConnectOpenCode = async () => {
    setBusy(true);
    setStatus(null);
    try {
      const result = await window.electron.mcp.connectOpenCode();
      if (result.ok) {
        setStatus(`Connected. Config saved to ${result.path}`);
      } else {
        setStatus(`Could not connect: ${result.error ?? "Unknown error"}`);
      }
    } catch (error) {
      setStatus(
        `Could not connect: ${error instanceof Error ? error.message : String(error)}`,
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <SettingsSwitch group="mcp" option={"backgroundMcp"} />
      <PreferenceRow
        title="Connect to OpenCode"
        description="Adds Tempus as a local MCP server to your global OpenCode configuration."
      >
        {(controlProps) => (
          <Button
            {...controlProps}
            type="button"
            disabled={busy}
            onClick={handleConnectOpenCode}
          >
            {busy ? "Connecting..." : "Connect"}
          </Button>
        )}
      </PreferenceRow>
      {status && (
        <p className="text-sm leading-5 text-muted-foreground">{status}</p>
      )}
    </>
  );
}
