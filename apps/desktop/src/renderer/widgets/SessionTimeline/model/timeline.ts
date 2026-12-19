import type { Session } from "@/entities/Session";

export type TimelineRange = "8h" | "16h" | "day";

export const timelineRanges = [
  { value: "8h", label: "Last 8 hours" },
  { value: "16h", label: "Last 16 hours" },
  { value: "day", label: "Day" },
] as const satisfies readonly { value: TimelineRange; label: string }[];

export const HOUR = 60 * 60 * 1000;
export const ROW_HEIGHT = 36;

export interface TimelineItem {
  session: Session;
  start: number;
  end: number;
  row: number;
  left: number;
  width: number;
}

/** Local midnight boundaries for the day containing `now`. */
export function getDayBounds(now: number) {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return { dayStart: start.getTime(), dayEnd: end.getTime() };
}

/**
 * Window inside today's bounds. `offset` is the start in hours after midnight;
 * null follows the current time rounded up to a full local hour.
 */
export function getWindow(range: TimelineRange, now: number, offset: number | null = null) {
  const { dayStart, dayEnd } = getDayBounds(now);
  if (range === "day") return { start: dayStart, end: dayEnd };

  const duration = (range === "8h" ? 8 : 16) * HOUR;
  const date = new Date(now);
  const intoHour = date.getMinutes() * 60_000 + date.getSeconds() * 1000 + date.getMilliseconds();
  const roundedNow = intoHour === 0 ? now : now + HOUR - intoHour;
  const requestedStart = offset === null ? roundedNow - duration : dayStart + offset * HOUR;
  const start = Math.max(dayStart, Math.min(dayEnd - duration, requestedStart));
  return { start, end: start + duration };
}

/** How many ticks to skip between hour labels for the given range. */
export function getTickLabelStep(range: TimelineRange) {
  if (range === "8h") return 1;
  if (range === "16h") return 2;
  return 3;
}

/** Moves the visible window by `hours`, clamped to today's bounds. */
export function getShiftedStart(
  start: number,
  end: number,
  dayStart: number,
  dayEnd: number,
  hours: number,
) {
  const duration = end - start;
  return Math.min(dayEnd - duration, Math.max(dayStart, start + hours * HOUR));
}

/** Positions a timestamp as a percentage of the visible window. */
export function toPercent(time: number, start: number, end: number) {
  return `${((time - start) / (end - start)) * 100}%`;
}

/** Clips sessions to the visible interval and assigns non-overlapping rows. */
export function layoutSessions(sessions: Session[], start: number, end: number, now: number) {
  const rowEnds: number[] = [];
  const visible = sessions
    // Keep the original session for tooltips and clicks; clip only visual bounds.
    .map((session) => ({
      session,
      start: Math.max(start, session.startedAt),
      end: Math.min(end, session.endedAt ?? now),
    }))
    .filter((item) => item.end > item.start)
    .sort((a, b) => a.start - b.start || a.end - b.end || a.session.id.localeCompare(b.session.id));

  const items = visible.map((item): TimelineItem => {
    let row = rowEnds.findIndex((rowEnd) => rowEnd <= item.start);
    if (row === -1) row = rowEnds.length;
    rowEnds[row] = item.end;
    return {
      ...item,
      row,
      left: ((item.start - start) / (end - start)) * 100,
      width: ((item.end - item.start) / (end - start)) * 100,
    };
  });
  return { items, rows: Math.max(1, rowEnds.length) };
}

/** Grid boundaries and interior ticks at full local hours. */
export function getTicks(start: number, end: number) {
  const ticks = [start];
  const hour = new Date(start);
  hour.setMinutes(0, 0, 0);
  for (let time = hour.getTime() + HOUR; time < end; time += HOUR) {
    // Avoid labels colliding with the window boundaries.
    if (time - start >= HOUR / 2 && end - time >= HOUR / 2) ticks.push(time);
  }
  return [...ticks, end];
}
