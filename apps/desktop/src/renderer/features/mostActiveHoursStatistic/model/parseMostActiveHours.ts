import type { Session } from "@/entities/Session";
import {
  getSessionFocusIntervals,
  type PeriodRange,
} from "@/entities/Statistic";
import type { MostActiveHourItem, MostActiveHoursResult } from "./types";

const HOURS_IN_DAY = 24;

/** End of the local hour that contains `timestamp`. */
function getNextHourStart(timestamp: number): number {
  const next = new Date(timestamp);
  next.setMinutes(0, 0, 0);
  next.setHours(next.getHours() + 1);
  return next.getTime();
}

/**
 * Focus time per local hour of day inside `range`. Sessions are split by
 * clock hour, so a session crossing midnight contributes to both days'
 * hours. Pauses and active sessions are excluded by the shared primitive.
 */
export function parseMostActiveHours(
  sessions: readonly Session[],
  range: PeriodRange,
): MostActiveHoursResult {
  const items: MostActiveHourItem[] = Array.from(
    { length: HOURS_IN_DAY },
    (_, hour) => ({ hour, focusMs: 0 }),
  );

  for (const session of sessions) {
    for (const interval of getSessionFocusIntervals(session, range)) {
      let cursor = interval.start;

      while (cursor < interval.end) {
        const hour = new Date(cursor).getHours();
        const next = Math.min(getNextHourStart(cursor), interval.end);
        if (next <= cursor) break;

        items[hour].focusMs += next - cursor;
        cursor = next;
      }
    }
  }

  const totalFocusMs = items.reduce((sum, item) => sum + item.focusMs, 0);
  const peak = items.reduce<MostActiveHourItem | null>(
    (best, item) =>
      item.focusMs > 0 && (!best || item.focusMs > best.focusMs) ? item : best,
    null,
  );

  return {
    items,
    peak,
    totalFocusMs,
  };
}
