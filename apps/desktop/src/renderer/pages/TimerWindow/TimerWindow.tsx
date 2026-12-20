import { useLayoutEffect, useRef } from "react";
import { Pin, PinOff, X } from "lucide-react";
import { windowMenu } from "@/shared/ipc/window";
import { useWindowState } from "@/shared/ipc/useWindowState";
import { formatTime } from "@/shared/lib/utils/formatTime";
import { usePreference } from "@/shared/model/preferences";
import { Button } from "@/shared/ui";
import { useMiniTimer } from "./model/useMiniTimer";

const MIN_WINDOW_WIDTH = 88;
const MIN_WINDOW_HEIGHT = 56;

export function TimerWindow() {
  const seconds = useMiniTimer();
  const { isPinned } = useWindowState();
  const [textSize] = usePreference("timerWindow", "textSize");
  const [resizeToText] = usePreference("timerWindow", "resizeToText");
  const textRef = useRef<HTMLParagraphElement>(null);
  const pinLabel = isPinned ? "Unpin" : "Pin on top";
  const PinIcon = isPinned ? PinOff : Pin;

  useLayoutEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const applySize = () => {
      const rect = el.getBoundingClientRect();
      windowMenu.setSize(
        Math.max(MIN_WINDOW_WIDTH, Math.ceil(rect.width) + 40),
        Math.max(MIN_WINDOW_HEIGHT, Math.ceil(rect.height) + 28),
      );
    };

    applySize();
    if (!resizeToText) return;

    const observer = new ResizeObserver(applySize);
    observer.observe(el);
    return () => observer.disconnect();
  }, [textSize, resizeToText]);

  return (
    <div className="app-drag group relative flex h-screen w-screen select-none items-center justify-center overflow-hidden bg-surface text-foreground">
      <p
        ref={textRef}
        style={{ fontSize: `${textSize}px` }}
        className="pointer-events-none w-fit whitespace-nowrap font-bold leading-none tabular-nums"
      >
        {formatTime(seconds)}
      </p>

      <div className="app-nodrag absolute top-1.5 right-1.5 flex gap-1 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100">
        <Button
          variant="ghost"
          size="icon"
          aria-label={pinLabel}
          aria-pressed={isPinned}
          title={pinLabel}
          onClick={() => windowMenu.togglePin()}
          className={`size-7 rounded-md text-foreground-secondary hover:bg-accent hover:text-foreground ${isPinned ? "bg-accent text-foreground" : ""}`}
        >
          <PinIcon className="size-4" aria-hidden="true" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Close"
          title="Close"
          onClick={() => windowMenu.close()}
          className="size-7 rounded-md text-foreground-secondary hover:bg-danger hover:text-foreground"
        >
          <X className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
