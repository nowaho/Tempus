import { twMerge } from "tailwind-merge";
import { Button } from "@ren/shared/ui/shadcn/button";
import { useSessionTimerControls } from "../model/useSessionTimerControls";

export function SessionTimerControls({ className }: { className?: string }) {
  const controls = useSessionTimerControls();

  if (!controls) return null;

  const { isPaused, togglePause, stop } = controls;

  return (
    <div
      className={twMerge("flex items-center gap-3", className)}
      role="group"
      aria-label="Focus timer controls"
    >
      {isPaused ? (
        <Button
          variant="timer"
          size="md"
          type="button"
          onClick={togglePause}
          className="px-5 py-2.5 text-sm font-semibold"
        >
          <span aria-hidden="true">▶</span> Resume
        </Button>
      ) : (
        <Button
          variant="timer"
          size="md"
          type="button"
          onClick={togglePause}
          className="px-5 py-2.5 text-sm font-semibold"
        >
          <span aria-hidden="true">Ⅱ</span> Pause
        </Button>
      )}
      <Button
        variant="timer"
        size="md"
        type="button"
        onClick={stop}
        className="px-5 py-2.5 text-sm font-semibold text-red-300 hover:bg-red-500/10"
      >
        <span aria-hidden="true">■</span> Stop
      </Button>
    </div>
  );
}
