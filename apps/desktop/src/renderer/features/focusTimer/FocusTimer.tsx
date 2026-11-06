import { Button } from "@ren/shared/ui/shadcn/button";
import { Icon } from "@ren/shared/ui/self/Icon";
import { formatTime } from "@ren/shared/utils/formatTime.ts";
import type { Activity } from "@ren/entities/Activity/types.ts";
import { TimerControls } from "./ui";

interface FocusTimerProps {
  seconds: number;
  pausedDuration: number;
  activity: Activity | null;
  isRunning: boolean;
  isPaused?: boolean;
  onPause?: () => void;
  onResume?: () => void;
  onStop?: () => void;
  onActivitySelect?: (activity: Activity | null) => void;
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
  return (
    <div className="flex flex-col gap-[20px] items-center relative">
      <p>Focus Timer</p>
      <p className={`text-[64px] font-bold ${isRunning ? "text-[90px]" : ""}`}>
        {formatTime(seconds)}
      </p>
      {isRunning && (
        <p className="text-[16px] absolute top-40 text-[var(--custom-gray-400)]">
          Pause {formatTime(pausedDuration)}
        </p>
      )}
      <div className="flex flex-col gap-[20px]">
        {isRunning &&
          (onActivitySelect ? (
            <Button
              onClick={() => onActivitySelect(activity)}
              className="gap-3 font-bold"
            >
              {activity?.icon ? <Icon name={activity?.icon} /> : "▣"}{" "}
              <span>{activity?.name ?? "Select Activity"}</span>
            </Button>
          ) : (
            <div className="flex w-fit items-center justify-center gap-3 rounded-2xl bg-[var(--custom-gray-800)] px-[26px] py-[7px] text-[16px] font-bold">
              {activity?.icon ? <Icon name={activity.icon} /> : "▣"}
              <span>{activity?.name ?? "Select Activity"}</span>
            </div>
          ))}
      </div>
      {isRunning && (
        <TimerControls
          isPaused={isPaused}
          onPause={onPause}
          onResume={onResume}
          onStop={onStop}
          isRunning={isRunning}
        />
      )}
    </div>
  );
}
