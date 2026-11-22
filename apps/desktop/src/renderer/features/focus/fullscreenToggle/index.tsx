import { useEffect, useState } from "react";
import { Maximize, Minimize } from "lucide-react";
import { Button } from "@/shared/ui/shadcn/button";
import type { Icon } from "shared/types";

export function FullscreenToggle() {
  const [isFullscreen, setIsFullscreen] = useState(!!document.fullscreenElement);
  const [error, setError] = useState("");

  useEffect(() => {
    const sync = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  async function toggleFullscreen() {
    setError("");
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      setError("Unable to change fullscreen mode. Try again.");
    }
  }

  const label = isFullscreen ? "Exit fullscreen" : "Enter fullscreen";
  const ToggleIcon: Icon = isFullscreen ? Minimize : Maximize;

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        aria-label={label}
        aria-pressed={isFullscreen}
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
