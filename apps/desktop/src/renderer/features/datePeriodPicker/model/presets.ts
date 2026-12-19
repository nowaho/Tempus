import {
  addDays,
  startOfDay,
  startOfWeek,
  subDays,
  subMonths,
  subYears,
} from "date-fns";
import type { PeriodRange } from "@/entities/Statistic";

export type PeriodPresetId =
  | "today"
  | "this-week"
  | "last-7-days"
  | "last-30-days"
  | "last-2-month"
  | "last-6-month"
  | "last-year";

export interface PeriodPreset {
  id: PeriodPresetId;
  label: string;
  /** Local midnight range for the preset; `to` is exclusive. */
  getRange: (now?: Date) => PeriodRange;
}

function getTodayRangeEnd(now: Date): Date {
  return addDays(startOfDay(now), 1);
}

export const PERIOD_PRESETS: PeriodPreset[] = [
  {
    id: "today",
    label: "Today",
    getRange(now = new Date()) {
      const from = startOfDay(now);
      const to = getTodayRangeEnd(now);
      return { from: from.getTime(), to: to.getTime() };
    },
  },
  {
    id: "this-week",
    label: "This week",
    getRange(now = new Date()) {
      const from = startOfWeek(now, { weekStartsOn: 1 });
      const to = addDays(from, 7);
      return { from: from.getTime(), to: to.getTime() };
    },
  },
  {
    id: "last-7-days",
    label: "Last 7 days",
    getRange(now = new Date()) {
      const to = getTodayRangeEnd(now);
      const from = subDays(to, 7);
      return { from: from.getTime(), to: to.getTime() };
    },
  },
  {
    id: "last-30-days",
    label: "Last 30 days",
    getRange(now = new Date()) {
      const to = getTodayRangeEnd(now);
      const from = subDays(to, 30);
      return { from: from.getTime(), to: to.getTime() };
    },
  },
  {
    id: "last-2-month",
    label: "Last 2 month",
    getRange(now = new Date()) {
      const from = subMonths(startOfDay(now), 2);
      const to = getTodayRangeEnd(now);
      return { from: from.getTime(), to: to.getTime() };
    },
  },
  {
    id: "last-6-month",
    label: "Last 6 month",
    getRange(now = new Date()) {
      const from = subMonths(startOfDay(now), 6);
      const to = getTodayRangeEnd(now);
      return { from: from.getTime(), to: to.getTime() };
    },
  },
  {
    id: "last-year",
    label: "Last year",
    getRange(now = new Date()) {
      const from = subYears(startOfDay(now), 1);
      const to = getTodayRangeEnd(now);
      return { from: from.getTime(), to: to.getTime() };
    },
  },
];
