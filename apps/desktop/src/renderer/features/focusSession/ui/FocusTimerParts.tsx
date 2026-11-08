import type { ReactNode } from "react";

import { twMerge } from "tailwind-merge";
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
  controls?: ReactNode;
  className?: string;
}

export function Root({
  state,
  actions,
  children,
  controls,
  className,
}: FocusTimerRootProps) {
  return (
    <FocusTimerContext.Provider value={{ ...state, ...actions }}>
      <div
        className={twMerge(
          "flex w-fit flex-col gap-[20px] items-center relative",
          className,
        )}
      >
        {controls}
        {children}
      </div>
    </FocusTimerContext.Provider>
  );
}

export function Title({ children = "Focus Timer" }: { children?: ReactNode }) {
  return <p className="pointer-events-none">{children}</p>;
}

export function Display() {
  const { seconds, isRunning } = useFocusTimerContext();
  return (
    <p
      className={`pointer-events-none font-bold ${isRunning ? "text-[90px]" : "text-[64px]"}`}
    >
      {formatTime(seconds)}
    </p>
  );
}

export function PauseDuration() {
  const { isRunning, pausedDuration } = useFocusTimerContext();
  if (!isRunning) return null;
  return (
    <p className="pointer-events-none text-[16px] absolute top-40 text-[var(--custom-gray-400)]">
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

export function SessionControl() {
  const {
    isRunning,
    sessions,
    selectedSessionId,
    onSessionSelect,
    onNewSession,
  } = useFocusTimerContext();
  const selectedSession = sessions.find(
    (session) => session.id === selectedSessionId,
  );
  const showName = sessions.length > 1;

  return (
    <div
      className={`absolute ${isRunning ? "top-0 left-full ml-5" : "-top-12 left-1/2 -translate-x-1/2"}`}
    >
      <Select
        value={selectedSessionId ?? ""}
        onValueChange={(id) =>
          id === "__new_session__" ? onNewSession() : onSessionSelect(id)
        }
      >
        <SelectTrigger
          aria-label="Select or add session"
          className={`max-w-[240px] gap-3 rounded-2xl bg-[var(--custom-gray-800)] px-[26px] text-[16px] font-bold ${showName ? "" : "justify-center [&>svg]:hidden"}`}
        >
          {showName ? (
            <span className="truncate">
              {selectedSession?.activity?.name ?? "Select session"}
            </span>
          ) : (
            <Icon name="PlusIcon" />
          )}
        </SelectTrigger>
        <SelectContent
          position="popper"
          align={isRunning ? "end" : "start"}
          className="min-w-[var(--radix-select-trigger-width)] max-w-[min(320px,calc(100vw-40px))]"
        >
          <SelectItem value="__new_session__">
            <Icon name="PlusIcon" />
            Add new session
          </SelectItem>
          {sessions.map((session, index) => (
            <SelectItem key={session.id} value={session.id}>
              <span className="flex min-w-0 flex-col items-start">
                <span className="max-w-[240px] truncate font-semibold">
                  {session.activity?.name ?? `Session ${index + 1}`}
                </span>
                <span className="max-w-[240px] truncate text-xs text-[var(--custom-gray-400)]">
                  {session.description || `Session ${index + 1}`}
                </span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
