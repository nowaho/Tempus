import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import { formatTime } from "@ren/shared/utils/formatTime";
import {
  FocusTimerContext,
  useFocusTimerContext,
  type FocusTimerState,
  type FocusTimerActions
} from "../model";

export interface FocusTimerRootProps {
  state: FocusTimerState;
  actions: FocusTimerActions;
  children: React.ReactNode;
  controls?: React.ReactNode;
  className?: string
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
      <div className={className}>
        {controls}
        {children}
      </div>
    </FocusTimerContext.Provider>
  );
}

export function Title({
  children = "Focus Timer",
  className,
}: {children?: ReactNode, className?: string}) {
  return (
    <p className={twMerge("pointer-events-none", className)}>{children}</p>
  );
}

export function Display({ className }: {className?: string}) {
  const { seconds } = useFocusTimerContext();
  return (
    <p
      className={twMerge(
        "pointer-events-none font-bold text-[64px]",
        className,
      )}
    >
      {formatTime(seconds)}
    </p>
  );
}

export function PauseDuration({ className }: {className?: string}) {
  const { isRunning, pausedDuration } = useFocusTimerContext();
  if (!isRunning) return null;
  return (
    <p
      className={twMerge(
        "pointer-events-none text-[16px] text-[var(--custom-gray-400)]",
        className,
      )}
    >
      Pause {formatTime(pausedDuration)}
    </p>
  );
}






