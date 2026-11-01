import {Button} from "@ren/shared/ui/self/Button";
import { formatTime } from "@ren/shared/utils/formatTime.ts";
import { Icon } from "@ren/shared/ui/self/Icon";
import type {Activity} from "@ren/entities/Activity/types.ts";

interface FocusTimerProps {
  seconds: number
  pausedDuration: number
  activity: Activity
  isRunning: boolean
  isPaused?: boolean
  onPause?: () => void
  onResume?: () => void
  onStop?: () => void
  onActivitySelect: (activity: Activity) => void
}

export function FocusTimer({
  seconds,
  pausedDuration,
  activity,
  onActivitySelect,
  isRunning,
  isPaused = false,
  onPause,
  onResume,
  onStop,
}: FocusTimerProps) {
  const controlClassName = "inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="flex flex-col gap-[20px] items-center relative">
      <p>Focus Timer</p>
      <p className={`text-[64px] font-bold ${isRunning ? 'text-[90px]' : ''}`}>{formatTime(seconds)}</p>
      {isRunning && <p className={`text-[16px] absolute top-40 text-[var(--custom-gray-400)]`}>
        Pause {formatTime(pausedDuration)}
      </p>}
      <div className="flex flex-col gap-[20px]">
        {isRunning && <Button onClick={() => onActivitySelect(activity)} className="gap-3 font-bold">
          {activity?.icon ? <Icon name={activity?.icon}/> : '▣'} <span>{activity?.name ?? 'Select Activity'}</span>
        </Button>}
      </div>
      {isRunning  && (
        <div className="flex items-center gap-3" role="group" aria-label="Focus timer controls">
          {isPaused ? (
            <button type="button" onClick={onResume} className={controlClassName}>
              <span aria-hidden="true">▶</span> Resume
            </button>
          ) : isRunning ? (
            <button type="button" onClick={onPause} className={controlClassName}>
              <span aria-hidden="true">Ⅱ</span> Pause
            </button>
          ) : null}
          <button
            type="button"
            onClick={onStop}
            className={`${controlClassName} text-red-300 hover:bg-red-500/10`}
          >
            <span aria-hidden="true">■</span> Stop
          </button>
        </div>
      )}
    </div>
  );
}
