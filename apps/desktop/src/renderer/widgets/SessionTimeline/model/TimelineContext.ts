import { createContext, useContext } from "react";
import type { useSessionTimeline } from "./useSessionTimeline";

export const TimelineContext = createContext<ReturnType<typeof useSessionTimeline> | null>(null);

export function useTimelineContext() {
  const context = useContext(TimelineContext);
  if (!context) throw new Error("Timeline parts must be rendered inside Timeline.Root.");
  return context;
}
