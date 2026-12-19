export type { DayStatistic } from "./model/useStatistic";
export { getLocalDayStarts } from "./model/days";
export {
  getFocusIntervalsMs,
  getSessionFocusIntervals,
  getSessionPausedMsInRange,
} from "./model/focusIntervals";
export type {
  FocusInterval,
  PeriodRange,
} from "./model/focusIntervals";
export {
  buildPeriodBucketPlan,
  getPeriodDayCount,
  getPreviousPeriodRange,
} from "./model/periodBuckets";
export type {
  PeriodBucketBounds,
  PeriodBucketPlan,
  PeriodBucketUnit,
} from "./model/periodBuckets";
export { useStatistic } from "./model/useStatistic";
export type {
  UseStatisticOptions,
  UseStatisticResult,
} from "./model/useStatistic";
export { useTodayStatistic } from "./model/useTodayStatistic";
export type { UseTodayStatisticResult } from "./model/useTodayStatistic";
