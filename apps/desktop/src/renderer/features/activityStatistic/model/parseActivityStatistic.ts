import type { Activity } from "@/entities/Activity";
import type { Session } from "@/entities/Session";
import {
  getFocusIntervalsMs,
  getSessionFocusIntervals,
  type PeriodRange,
} from "@/entities/Statistic";
import type { ActivityStatisticItem } from "./types";

const NO_ACTIVITY_ID = "__no_activity__";
const NO_ACTIVITY_COLOR = "#737373";

/**
 * Builds activity rows with focus time clipped to `range`.
 * Activities without tracked focus time inside the period are omitted;
 * sessions without an activity are grouped into a "No activity" row.
 */
export function parseActivityStatistic(
  sessions: readonly Session[],
  activities: readonly Activity[],
  range: PeriodRange,
): ActivityStatisticItem[] {
  const focusMsByActivity = new Map<string, number>();

  for (const session of sessions) {
    const focusMs = getFocusIntervalsMs(
      getSessionFocusIntervals(session, range),
    );
    if (focusMs <= 0) continue;

    const activityId = session.activity?.id ?? NO_ACTIVITY_ID;
    focusMsByActivity.set(
      activityId,
      (focusMsByActivity.get(activityId) ?? 0) + focusMs,
    );
  }

  const items: ActivityStatisticItem[] = activities
    .filter((activity) => focusMsByActivity.has(activity.id))
    .map((activity) => ({
      id: activity.id,
      name: activity.name,
      color: activity.color,
      totalMinutes: Math.floor(
        (focusMsByActivity.get(activity.id) ?? 0) / 60_000,
      ),
    }));

  const noActivityMs = focusMsByActivity.get(NO_ACTIVITY_ID) ?? 0;
  if (noActivityMs > 0) {
    items.push({
      id: NO_ACTIVITY_ID,
      name: "No activity",
      color: NO_ACTIVITY_COLOR,
      totalMinutes: Math.floor(noActivityMs / 60_000),
    });
  }

  items.sort((a, b) => b.totalMinutes - a.totalMinutes);

  return items;
}
