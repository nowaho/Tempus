import {
  addDays,
  differenceInCalendarMonths,
  format,
  startOfDay,
  startOfMonth,
  subDays,
  subMonths,
} from "date-fns";
import type { DateRange } from "react-day-picker";
import type { PeriodRange } from "@/entities/Statistic";

/** Converts a half-open period range to an inclusive calendar selection. */
export function toDateRange(range: PeriodRange): DateRange {
  const from = new Date(range.from);
  const lastDay = subDays(new Date(range.to), 1);
  return {
    from,
    to: lastDay.getTime() < from.getTime() ? from : lastDay,
  };
}

/** Converts an inclusive calendar selection to a half-open period range. */
export function fromDateRange(dateRange: DateRange): PeriodRange | null {
  if (!dateRange.from) return null;

  const from = startOfDay(dateRange.from);
  const lastDay = startOfDay(dateRange.to ?? dateRange.from);
  const to = addDays(lastDay, 1);

  if (to.getTime() <= from.getTime()) return null;

  return { from: from.getTime(), to: to.getTime() };
}

export function isSamePeriodRange(
  left: PeriodRange,
  right: PeriodRange,
): boolean {
  return left.from === right.from && left.to === right.to;
}

/**
 * Month to open the two-month calendar on. Keeps the selected range visible
 * when it fits and otherwise shows the two latest months of the selection.
 */
export function getCalendarDefaultMonth(
  dateRange: DateRange | undefined,
): Date | undefined {
  if (!dateRange?.from) return undefined;

  const fromMonth = startOfMonth(dateRange.from);
  if (!dateRange.to) return fromMonth;

  const toMonth = startOfMonth(dateRange.to);
  if (differenceInCalendarMonths(toMonth, fromMonth) < 2) return fromMonth;

  return subMonths(toMonth, 1);
}

export function formatPeriodRange(range: PeriodRange): string {
  const from = new Date(range.from);
  const to = subDays(new Date(range.to), 1);

  if (from.getFullYear() === to.getFullYear()) {
    return `${format(from, "MMM d")} – ${format(to, "MMM d, y")}`;
  }

  return `${format(from, "MMM d, y")} – ${format(to, "MMM d, y")}`;
}
