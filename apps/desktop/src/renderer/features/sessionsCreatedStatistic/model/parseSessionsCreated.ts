import type { Session } from "@/entities/Session";
import {
  buildPeriodBucketPlan,
  getPreviousPeriodRange,
  type PeriodRange,
} from "@/entities/Statistic";
import type {
  SessionsCreatedChartItem,
  SessionsCreatedStatisticResult,
} from "./types";

function isCompletedSessionCreatedInRange(
  session: Session,
  range: PeriodRange,
): boolean {
  return (
    session.endedAt !== null &&
    session.startedAt >= range.from &&
    session.startedAt < range.to
  );
}

function getDeltaPercent(current: number, previous: number): number | null {
  if (previous === 0) return null;
  return Math.round(((current - previous) / previous) * 100);
}

/**
 * Counts completed sessions created (started) inside `range`, grouped into
 * buckets whose scale is derived from the range length. Also counts sessions
 * in the preceding equal period for the trend comparison.
 */
export function parseSessionsCreated(
  sessions: readonly Session[],
  previousSessions: readonly Session[],
  range: PeriodRange,
): SessionsCreatedStatisticResult {
  const { unit, buckets } = buildPeriodBucketPlan(range);
  const items: SessionsCreatedChartItem[] = buckets.map((bucket) => ({
    ...bucket,
    count: 0,
  }));

  let total = 0;

  for (const session of sessions) {
    if (!isCompletedSessionCreatedInRange(session, range)) continue;

    const item = items.find(
      (bucket) =>
        session.startedAt >= bucket.from && session.startedAt < bucket.to,
    );
    if (!item) continue;

    item.count += 1;
    total += 1;
  }

  const previousRange = getPreviousPeriodRange(range);
  const previousTotal = previousSessions.reduce(
    (count, session) =>
      count + (isCompletedSessionCreatedInRange(session, previousRange) ? 1 : 0),
    0,
  );

  return {
    items,
    total,
    previousTotal,
    deltaPercent: getDeltaPercent(total, previousTotal),
    unit,
  };
}
