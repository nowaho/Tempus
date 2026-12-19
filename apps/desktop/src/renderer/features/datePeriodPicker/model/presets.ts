import {
  addDays,
  startOfDay,
  subDays,
  subMonths,
  subYears,
} from "date-fns";
import type { PeriodRange } from "@/entities/Statistic";

export type PeriodPresetId =
  | "today"
  | "last-7-days"
  | "last-14-days"
  | "last-30-days"
  | "last-3-months"
  | "last-6-months"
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

function getLastDaysRange(days: number, now = new Date()): PeriodRange {
  const to = getTodayRangeEnd(now);
  const from = subDays(to, days);
  return { from: from.getTime(), to: to.getTime() };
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
    id: "last-7-days",
    label: "Last 7 days",
    getRange(now = new Date()) {
      return getLastDaysRange(7, now);
    },
  },
  {
    id: "last-14-days",
    label: "Last 14 days",
    getRange(now = new Date()) {
      return getLastDaysRange(14, now);
    },
  },
  {
    id: "last-30-days",
    label: "Last 30 days",
    getRange(now = new Date()) {
      return getLastDaysRange(30, now);
    },
  },
  {
    id: "last-3-months",
    label: "Last 3 months",
    getRange(now = new Date()) {
      const from = subMonths(startOfDay(now), 3);
      const to = getTodayRangeEnd(now);
      return { from: from.getTime(), to: to.getTime() };
    },
  },
  {
    id: "last-6-months",
    label: "Last 6 months",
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
