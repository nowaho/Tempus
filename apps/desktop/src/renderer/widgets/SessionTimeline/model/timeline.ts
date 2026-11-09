import type { Session } from "@ren/entities/Session";

export type TimelineRange = "8h" | "16h" | "day";

// hour in milliseconds
const HOUR = 60 * 60 * 1000;

/**
 * Returns a window within today's local midnight boundaries.
 * A numeric offset is the start position in hours after midnight;
 * null follows the current time rounded up to a full local hour.
 */
export function getTimelineWindow(range: TimelineRange, now: number, offset: number | null = null) {
  // Day view uses local midnight boundaries. Advancing the calendar date also
  // handles daylight saving changes, when a local day can last 23 or 25 hours.
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  const dayStart = start.getTime();
  const dayEnd = end.getTime();
  if (range === "day") return { start: dayStart, end: dayEnd };

  const duration = (range === "8h" ? 8 : 16) * HOUR;
  // Round only the automatic window boundary, keeping actual session times intact.
  // Exactly HH:00:00.000 stays unchanged; any later instant advances to the next hour.
  const currentTime = new Date(now);
  const timeIntoHour = currentTime.getMinutes() * 60 * 1000
    + currentTime.getSeconds() * 1000 + currentTime.getMilliseconds();
  const roundedNow = timeIntoHour === 0 ? now : now + HOUR - timeIntoHour;
  const requestedStart = offset === null ? roundedNow - duration : dayStart + offset * HOUR;
  // Clamp the start rather than shortening the window at the day boundaries.
  const windowStart = Math.max(dayStart, Math.min(dayEnd - duration, requestedStart));
  return { start: windowStart, end: windowStart + duration };
}

/** Calculates bounded offsets for moving one hour in either direction. */
export function getTimelineNavigation(range: TimelineRange, now: number, offset: number | null) {
  const day = getTimelineWindow("day", now);
  const window = getTimelineWindow(range, now, offset);
  const duration = window.end - window.start;
  return {
    canGoBack: range !== "day" && window.start > day.start,
    canGoForward: range !== "day" && window.end < day.end,
    previousOffset: (Math.max(day.start, window.start - HOUR) - day.start) / HOUR,
    nextOffset: (Math.min(day.end - duration, window.start + HOUR) - day.start) / HOUR,
  };
}

/** Clips sessions to the visible interval and assigns non-overlapping rows. */
export function layoutSessions(sessions: Session[], start: number, end: number, now: number) {
  // Each entry stores the end time of the last session assigned to that row.
  const rowEnds: number[] = [];
  const visible = sessions
    // Preserve the original session for tooltips and click handlers while
    // clipping its visual bounds. Unfinished sessions extend to the current time.
    .map((session) => ({
      session,
      start: Math.max(start, session.startedAt),
      end: Math.min(end, session.endedAt ?? now),
    }))
    // Exclude sessions outside the window and intervals with no visible duration.
    .filter((item) => item.end > item.start)
    // Process sessions chronologically; use end time and ID to break ties consistently.
    .sort((a, b) => a.start - b.start || a.end - b.end || a.session.id.localeCompare(b.session.id));

  const items = visible.map((item) => {
    // Reuse the first available row. Sessions that touch at an endpoint may
    // share a row; overlapping sessions require separate rows.
    let row = rowEnds.findIndex((rowEnd) => rowEnd <= item.start);
    if (row === -1) row = rowEnds.length;
    rowEnds[row] = item.end;
    return {
      ...item,
      row,
      // Percentage coordinates let the UI scale bars to the timeline width.
      left: ((item.start - start) / (end - start)) * 100,
      width: ((item.end - item.start) / (end - start)) * 100,
    };
  });
  // Keep room for the grid and empty-state message even when there are no sessions.
  return { items, rows: Math.max(1, rowEnds.length) };
}

/** Returns both window boundaries and the hourly grid marks between them. */
export function getTimelineTicks(start: number, end: number) {
  const ticks = [start];
  // Find the next full local hour, then advance in one-hour elapsed-time steps.
  const next = new Date(start);
  next.setMinutes(0, 0, 0);
  let time = next.getTime() + HOUR;
  for (; time < end; time += HOUR) {
    // Keep boundary labels from colliding with nearby hour labels.
    if (time - start >= HOUR / 2 && end - time >= HOUR / 2) ticks.push(time);
  }
  // Always include the exact end, even when a rolling window ends between hours.
  ticks.push(end);
  return ticks;
}
