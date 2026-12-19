import {
  addDays,
  addHours,
  addMonths,
  differenceInCalendarDays,
  format,
  startOfMonth,
  subDays,
} from "date-fns";
import type { PeriodRange } from "./focusIntervals";

/** Bucket scale chosen from the length of the requested period. */
export type PeriodBucketUnit = "2-hours" | "day" | "week" | "month";

export interface PeriodBucketBounds {
  label: string;
  rangeLabel: string;
  from: number;
  to: number;
}

export interface PeriodBucketPlan {
  unit: PeriodBucketUnit;
  buckets: PeriodBucketBounds[];
}

const HOUR_BUCKET_SPAN = 2;
const MAX_DAY_SPAN = 7;
const MAX_WEEK_SPAN = 31;

/** Number of local calendar days covered by a half-open period range. */
export function getPeriodDayCount(range: PeriodRange): number {
  return Math.max(
    0,
    differenceInCalendarDays(new Date(range.to), new Date(range.from)),
  );
}

/** Preceding period with the same number of local calendar days. */
export function getPreviousPeriodRange(range: PeriodRange): PeriodRange {
  const days = Math.max(1, getPeriodDayCount(range));
  return {
    from: subDays(new Date(range.from), days).getTime(),
    to: range.from,
  };
}

function getUnitForDayCount(days: number): PeriodBucketUnit {
  if (days <= 1) return "2-hours";
  if (days <= MAX_DAY_SPAN) return "day";
  if (days <= MAX_WEEK_SPAN) return "week";
  return "month";
}

function buildTwoHourBuckets(range: PeriodRange): PeriodBucketBounds[] {
  const buckets: PeriodBucketBounds[] = [];
  let cursor = range.from;

  while (cursor < range.to) {
    const next = Math.min(
      addHours(new Date(cursor), HOUR_BUCKET_SPAN).getTime(),
      range.to,
    );
    const start = new Date(cursor);
    const end = new Date(next);

    buckets.push({
      label: format(start, "HH"),
      rangeLabel: `${format(start, "HH:mm")}–${format(end, "HH:mm")}`,
      from: cursor,
      to: next,
    });
    cursor = next;
  }

  return buckets;
}

function buildDayBuckets(range: PeriodRange): PeriodBucketBounds[] {
  const buckets: PeriodBucketBounds[] = [];
  let cursor = range.from;

  while (cursor < range.to) {
    const next = Math.min(addDays(new Date(cursor), 1).getTime(), range.to);
    const start = new Date(cursor);

    buckets.push({
      label: format(start, "EEE"),
      rangeLabel: format(start, "EEE, MMM d"),
      from: cursor,
      to: next,
    });
    cursor = next;
  }

  return buckets;
}

function buildWeekBuckets(range: PeriodRange): PeriodBucketBounds[] {
  const buckets: PeriodBucketBounds[] = [];
  let cursor = range.from;

  while (cursor < range.to) {
    const next = Math.min(addDays(new Date(cursor), 7).getTime(), range.to);
    const start = new Date(cursor);
    const lastDay = subDays(new Date(next), 1);

    buckets.push({
      label:
        start.getMonth() === lastDay.getMonth()
          ? `${format(start, "d")}–${format(lastDay, "d")}`
          : `${format(start, "MMM d")}–${format(lastDay, "MMM d")}`,
      rangeLabel: `${format(start, "MMM d")} – ${format(lastDay, "MMM d")}`,
      from: cursor,
      to: next,
    });
    cursor = next;
  }

  return buckets;
}

function buildMonthBuckets(range: PeriodRange): PeriodBucketBounds[] {
  const buckets: PeriodBucketBounds[] = [];
  let cursor = range.from;

  while (cursor < range.to) {
    const nextMonthStart = startOfMonth(
      addMonths(new Date(cursor), 1),
    ).getTime();
    const next = Math.min(nextMonthStart, range.to);
    const start = new Date(cursor);

    buckets.push({
      label: format(start, "MMM"),
      rangeLabel: format(start, "MMMM yyyy"),
      from: cursor,
      to: next,
    });
    cursor = next;
  }

  return buckets;
}

/**
 * Bucket plan for a period, chosen from the range length alone:
 * one day → every 2 hours, up to a week → days, up to a month → weeks,
 * longer ranges → months.
 */
export function buildPeriodBucketPlan(range: PeriodRange): PeriodBucketPlan {
  const unit = getUnitForDayCount(getPeriodDayCount(range));

  switch (unit) {
    case "2-hours":
      return { unit, buckets: buildTwoHourBuckets(range) };
    case "day":
      return { unit, buckets: buildDayBuckets(range) };
    case "week":
      return { unit, buckets: buildWeekBuckets(range) };
    case "month":
      return { unit, buckets: buildMonthBuckets(range) };
  }
}
