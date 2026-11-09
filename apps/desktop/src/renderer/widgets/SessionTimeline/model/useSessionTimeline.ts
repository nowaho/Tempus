import { useEffect, useState } from "react";
import type { Session } from "@ren/entities/Session";
import { getTimelineNavigation, getTimelineTicks, getTimelineWindow, layoutSessions } from "./timeline";
import type { TimelineRange } from "./timeline";

export interface TimelineOptions {
  sessions: Session[];
  initialRange?: TimelineRange;
  /** Controlled period; omit to use the internal period state. */
  range?: TimelineRange;
  onRangeChange?: (range: TimelineRange) => void;
  /** Start position in hours after local midnight; null follows the current time. */
  offset?: number | null;
  initialOffset?: number | null;
  onOffsetChange?: (offset: number | null) => void;
  onSessionClick?: (session: Session) => void;
}

export const TIMELINE_ROW_HEIGHT = 36;

export function useSessionTimeline({ sessions, initialRange = "day", range: controlledRange, onRangeChange, offset: controlledOffset, initialOffset = null, onOffsetChange, onSessionClick }: TimelineOptions) {
  const [internalRange, setInternalRange] = useState<TimelineRange>(initialRange);
  const range = controlledRange ?? internalRange;
  const [internalOffset, setInternalOffset] = useState<number | null>(initialOffset);
  const offset = controlledOffset === undefined ? internalOffset : controlledOffset;
  const [now, setNow] = useState(Date.now);

  function handleRangeChange(nextRange: TimelineRange) {
    if (controlledRange === undefined) setInternalRange(nextRange);
    onRangeChange?.(nextRange);
  }

  function handleOffsetChange(nextOffset: number | null) {
    if (controlledOffset === undefined) setInternalOffset(nextOffset);
    onOffsetChange?.(nextOffset);
  }

  useEffect(() => {
    const update = () => setNow(Date.now());
    const interval = window.setInterval(update, 1000);
    window.addEventListener("focus", update);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", update);
    };
  }, []);

  const { start, end } = getTimelineWindow(range, now, offset);
  const navigation = getTimelineNavigation(range, now, offset);
  const { items, rows } = layoutSessions(sessions, start, end, now);

  return {
    range,
    offset,
    ...navigation,
    onOffsetChange: handleOffsetChange,
    now,
    start,
    end,
    items,
    ticks: getTimelineTicks(start, end),
    height: rows * TIMELINE_ROW_HEIGHT + 12,
    onRangeChange: handleRangeChange,
    onSessionClick,
  };
}
