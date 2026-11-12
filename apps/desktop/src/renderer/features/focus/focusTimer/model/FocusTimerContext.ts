import { createContext, useContext } from "react";

export interface FocusTimerState {
  seconds: number;
  pausedDuration: number;
  isRunning: boolean;
}

export const FocusTimerContext = createContext<FocusTimerState | null>(null);

export function useFocusTimerContext() {
  const context = useContext(FocusTimerContext);
  if (!context)
    throw new Error(
      "FocusTimer components must be rendered inside FocusTimer.Root",
    );
  return context;
}
