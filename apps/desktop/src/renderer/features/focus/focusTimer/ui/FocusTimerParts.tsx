import type { CSSProperties, ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import { formatTime } from "@/shared/lib/utils/formatTime";
import {
  FocusTimerContext,
  useFocusTimerContext,
  type FocusTimerState,
} from "../model";

export interface FocusTimerRootProps {
  state: FocusTimerState;
  children: React.ReactNode;
  className?: string
}

export function Root({
  state,
  children,
  className,
}: FocusTimerRootProps) {
  return (
    <FocusTimerContext.Provider value={state}>
      <div className={className}>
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

export function Display({ className, style }: {className?: string; style?: CSSProperties}) {
  const { seconds } = useFocusTimerContext();
  return (
    <p
      style={style}
      className={twMerge(
        "pointer-events-none font-bold text-[64px] leading-none",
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
        "pointer-events-none text-[16px] text-[var(--foreground-secondary)]",
        className,
      )}
    >
      Pause {formatTime(pausedDuration)}
    </p>
  );
}






