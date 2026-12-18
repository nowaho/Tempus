import { useMemo } from "react";
import { useActivities, type Activity } from "@/entities/Activity";
import {
  getIntervalOverlapMs,
  getSessionPauseIntervals,
  useSessions,
  type Session,
} from "@/entities/Session/@x/statistic";
import type { ActivityAndTime } from "@/features/activityDistribution";

const PERIOD_MONTH = 2; // March (0-based)
const PERIOD_FROM_DAY = 2;
const PERIOD_TO_DAY = 9;

export interface ActivityPeriodRange {
  /** Inclusive start of the period (epoch ms). */
  from: number;
  /** Exclusive end of the period (epoch ms). */
  to: number;
}

export interface UseActivityPeriodStatisticResult {
  /** Activities with `totalMinutes` calculated for the requested period. */
  items: Activity[];
  activitiesAndTime: ActivityAndTime[];
  totalTimeActivity: number;
  isLoading: boolean;
  error: Error | null;
}

/** Local March 2–9 range of the current year. */
export function getActivityPeriodRange(now = new Date()): ActivityPeriodRange {
  const year = now.getFullYear();
  return {
    from: new Date(year, PERIOD_MONTH, PERIOD_FROM_DAY).getTime(),
    to: new Date(year, PERIOD_MONTH, PERIOD_TO_DAY).getTime(),
  };
}

/** Focus milliseconds per activity, clipped to the requested period. */
function aggregateActivityFocusMs(
  sessions: readonly Session[],
  range: ActivityPeriodRange,
): Map<string, number> {
  const totalMsByActivity = new Map<string, number>();

  for (const session of sessions) {
    if (!session.activity || session.endedAt === null) continue;

    const sessionMs = getIntervalOverlapMs(
      range.from,
      range.to,
      session.startedAt,
      session.endedAt,
    );
    if (sessionMs <= 0) continue;

    const pausedMs = getSessionPauseIntervals(session).reduce(
      (total, pause) =>
        total +
        getIntervalOverlapMs(range.from, range.to, pause.start, pause.end),
      0,
    );
    const focusedMs = Math.max(0, sessionMs - pausedMs);
    const activityId = session.activity.id;

    totalMsByActivity.set(
      activityId,
      (totalMsByActivity.get(activityId) ?? 0) + focusedMs,
    );
  }

  return totalMsByActivity;
}

/**
 * Loads all activities and completed sessions for March 2–9, then exposes
 * per-activity focus time for the period to both activity statistics views.
 */
export function useActivityPeriodStatistic(): UseActivityPeriodStatisticResult {
  const [range] = useMemo(() => [getActivityPeriodRange()], []);

  const {
    data: activitiesData,
    isLoading: isActivitiesLoading,
    error: activitiesError,
  } = useActivities();
  const {
    data: sessionsData,
    isLoading: isSessionsLoading,
    error: sessionsError,
  } = useSessions({
    meta: {
      range: { from: range.from, to: range.to },
    },
  });

  const items = useMemo<Activity[]>(() => {
    const activities = activitiesData?.items ?? [];
    const focusMsByActivity = aggregateActivityFocusMs(
      sessionsData?.items ?? [],
      range,
    );

    return activities.map((activity) => ({
      ...activity,
      totalMinutes: Math.floor(
        (focusMsByActivity.get(activity.id) ?? 0) / 60_000,
      ),
    }));
  }, [activitiesData, sessionsData, range]);

  const activitiesAndTime = useMemo<ActivityAndTime[]>(
    () =>
      items.map((item) => ({
        id: item.id,
        name: item.name,
        time: item.totalMinutes ?? 0,
        color: item.color,
      })),
    [items],
  );

  const totalTimeActivity = useMemo(
    () => activitiesAndTime.reduce((sum, item) => sum + item.time, 0),
    [activitiesAndTime],
  );

  return {
    items,
    activitiesAndTime,
    totalTimeActivity,
    isLoading: isActivitiesLoading || isSessionsLoading,
    error: activitiesError ?? sessionsError ?? null,
  };
}
