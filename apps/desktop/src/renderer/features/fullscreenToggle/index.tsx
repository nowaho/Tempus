import { useState } from "react";
import { Maximize, Minimize } from "lucide-react";
import { useWindowState } from "@/shared/ipc/useWindowState.ts";
import { windowMenu } from "@/shared/ipc/window.ts";
import { Button } from "@/shared/ui/shadcn/button.tsx";
import type { Icon } from "shared/types";

export function FullscreenToggle() {
  const { isFullScreen } = useWindowState();
  const [error, setError] = useState("");

  async function toggleFullscreen() {
    setError("");
    try {
      await windowMenu.toggleFullscreen();
    } catch {
      setError("Unable to change fullscreen mode. Try again.");
    }
  }

  const label = isFullScreen ? "Exit fullscreen" : "Enter fullscreen";
  const ToggleIcon: Icon = isFullScreen ? Minimize : Maximize;

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        aria-label={label}
        aria-pressed={isFullScreen}
        title={label}
        onClick={toggleFullscreen}
        className="size-12 rounded-xl bg-[var(--custom-gray-800)] text-foreground [&_svg]:size-6"
      >
        <ToggleIcon aria-hidden="true" />
      </Button>
      {error && <span role="alert" className="max-w-48 text-xs text-destructive">{error}</span>}
    </>
  );
}
