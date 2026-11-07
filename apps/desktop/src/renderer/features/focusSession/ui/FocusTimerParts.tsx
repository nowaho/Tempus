import type { ReactNode } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ren/shared/ui/shadcn/select";
import { Icon } from "@ren/shared/ui/self/Icon";
import { formatTime } from "@ren/shared/utils/formatTime";
import { TimerControls } from "./TimerControls";
import {
  FocusTimerContext,
  useFocusTimerContext,
} from "../model/FocusTimerContext";
import type {
  FocusTimerState,
  FocusTimerActions,
} from "../model/FocusTimerContext";

interface FocusTimerRootProps {
  state: FocusTimerState;
  actions: FocusTimerActions;
  children: ReactNode;
}

export function Root({ state, actions, children }: FocusTimerRootProps) {
  return (
    <FocusTimerContext.Provider value={{ ...state, ...actions }}>
      <div className="flex flex-col gap-[20px] items-center relative">
        {children}
      </div>
    </FocusTimerContext.Provider>
  );
}

export function Title({ children = "Focus Timer" }: { children?: ReactNode }) {
  return <p>{children}</p>;
}

export function Display() {
  const { seconds, isRunning } = useFocusTimerContext();
  return (
    <p className={`font-bold ${isRunning ? "text-[90px]" : "text-[64px]"}`}>
      {formatTime(seconds)}
    </p>
  );
}

export function PauseDuration() {
  const { isRunning, pausedDuration } = useFocusTimerContext();
  if (!isRunning) return null;
  return (
    <p className="text-[16px] absolute top-40 text-[var(--custom-gray-400)]">
      Pause {formatTime(pausedDuration)}
    </p>
  );
}

export function Activity() {
  const { isRunning, activity, activities, onActivitySelect } =
    useFocusTimerContext();
  if (!isRunning) return null;

  // Keep an API-provided selection visible even if it is missing from the options.
  const options =
    activity && !activities.some((option) => option.id === activity.id)
      ? [activity, ...activities]
      : activities;

  return (
    <Select
      value={activity?.id ?? ""}
      disabled={!onActivitySelect}
      onValueChange={(id) => {
        const selectedActivity = options.find((option) => option.id === id);
        if (selectedActivity) onActivitySelect?.(selectedActivity);
      }}
    >
      <SelectTrigger
        aria-label="Session activity"
        className="gap-3 rounded-2xl bg-[var(--custom-gray-800)] px-[26px] text-[16px] font-bold"
      >
        <SelectValue placeholder="Select Activity" />
      </SelectTrigger>
      <SelectContent
        position="popper"
        align="start"
        className="w-[var(--radix-select-trigger-width)] min-w-0"
      >
        {options.map((option) => (
          <SelectItem key={option.id} value={option.id}>
            <span className="flex items-center gap-3">
              {option.icon && <Icon name={option.icon} />}
              {option.name}
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function Controls() {
  const { isRunning, isPaused, onPause, onResume, onStop } =
    useFocusTimerContext();
  if (!isRunning) return null;
  return (
    <TimerControls
      isRunning={isRunning}
      isPaused={isPaused}
      onPause={onPause}
      onResume={onResume}
      onStop={onStop}
    />
  );
}
