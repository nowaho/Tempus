import { Button } from "@ren/shared/ui/shadcn/button";

export interface TimerControlsProps {
  isPaused: boolean;
  onPause?: () => void;
  onResume?: () => void;
  onStop?: () => void;
  isRunning: boolean;
}

export function TimerControls({
  isPaused = false,
  onPause,
  onResume,
  onStop,
  isRunning,
}: TimerControlsProps) {
  return (
    <div
      className="flex items-center gap-3"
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
      ) : isRunning ? (
        <Button
          variant="timer"
          size="md"
          type="button"
          onClick={onPause}
          className="px-5 py-2.5 text-sm font-semibold"
        >
          <span aria-hidden="true">Ⅱ</span> Pause
        </Button>
      ) : null}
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
