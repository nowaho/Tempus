import { createContext, useContext } from "react";
import type { Activity } from "@ren/entities/Activity/types";
import type { Session } from "@ren/entities/Session";

export interface FocusTimerState {
  seconds: number;
  pausedDuration: number;
  activity: Activity | null;
  activities: Activity[];
  sessions: Session[];
  selectedSessionId: Session["id"] | null;
  isRunning: boolean;
  isPaused: boolean;
}

export interface FocusTimerActions {
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onSessionSelect: (id: Session["id"]) => void;
  onNewSession: () => void;
  onActivitySelect?: (activity: Activity | null) => void;
}

export const FocusTimerContext = createContext<
  (FocusTimerState & FocusTimerActions) | null
>(null);

export function useFocusTimerContext() {
  const context = useContext(FocusTimerContext);
  if (!context)
    throw new Error(
      "FocusTimer components must be rendered inside FocusTimer.Root",
    );
  return context;
}
