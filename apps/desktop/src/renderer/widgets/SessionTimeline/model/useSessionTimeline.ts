import { useState } from "react";
import {
  HOUR,
  getDayBounds,
  getShiftedStart,
  getTickLabelStep,
  getTicks,
  getWindow,
  layoutSessions,
  type TimelineRange,
} from "./timeline";
import { useNow } from "./useNow";
import { useTimelineSessions } from "./useTimelineSessions";

export interface UseSessionTimelineOptions {
  /** Controlled period; omit to manage it internally. */
  range?: TimelineRange;
  onRangeChange?: (range: TimelineRange) => void;
}

/**
 * Owns all SessionTimeline state and derived timeline data:
 * current time, selected range, navigation offset, layout and ticks.
 */
export function useSessionTimeline({
  range: controlledRange,
  onRangeChange,
}: UseSessionTimelineOptions = {}) {
  const now = useNow();
  const [ownRange, setOwnRange] = useState<TimelineRange>("day");
  const [offset, setOffset] = useState<number | null>(null);
  const range = controlledRange ?? ownRange;

  const changeRange = (next: TimelineRange) => {
    if (controlledRange === undefined) setOwnRange(next);
    onRangeChange?.(next);
  };

  const { sessions, isLoading, error } = useTimelineSessions(now);
  const { dayStart, dayEnd } = getDayBounds(now);
  const { start, end } = getWindow(range, now, offset);
  const { items, rows } = layoutSessions(sessions, start, end, now);
  const ticks = getTicks(start, end);

  const isDayRange = range === "day";
  const canGoBack = !isDayRange && start > dayStart;
  const canGoForward = !isDayRange && end < dayEnd;

  const shift = (hours: number) => {
    const nextStart = getShiftedStart(start, end, dayStart, dayEnd, hours);
    setOffset((nextStart - dayStart) / HOUR);
  };
  const resetOffset = () => setOffset(null);

  return {
    now,
    range,
    isDayRange,
    start,
    end,
    endIsDayEnd: end === dayEnd,
    ticks,
    labelStep: getTickLabelStep(range),
    items,
    rows,
    isLoading,
    error,
    canGoBack,
    canGoForward,
    isOffsetApplied: offset !== null,
    changeRange,
    shift,
    resetOffset,
  };
}
