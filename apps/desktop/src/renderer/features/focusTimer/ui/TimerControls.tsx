import { useFocusTimerContext } from "@ren/features/focusTimer/model/FocusTimerContext.ts";
import { twMerge } from "tailwind-merge";
import { Button } from "@ren/shared/ui/shadcn/button.tsx";

export function TimerControls({ className }: { className?: string }) {
  const { isRunning, isPaused, onPause, onResume, onStop } =
    useFocusTimerContext();

  if (!isRunning) return null;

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
          onClick={onResume}
          className="px-5 py-2.5 text-sm font-semibold"
        >
          <span aria-hidden="true">▶</span> Resume
        </Button>
      ) : (
        <Button
          variant="timer"
          size="md"
          type="button"
          onClick={onPause}
          className="px-5 py-2.5 text-sm font-semibold"
        >
          <span aria-hidden="true">Ⅱ</span> Pause
        </Button>
      )}
      <Button
        variant="timer"
        size="md"
        type="button"
        onClick={onStop}
        className="px-5 py-2.5 text-sm font-semibold text-red-300 hover:bg-red-500/10"
      >
        <span aria-hidden="true">■</span> Stop
      </Button>
    </div>
  );
}