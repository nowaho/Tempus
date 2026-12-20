export {
  SESSION_TIMER_TEXT_SIZE_LIMITS,
  TIMER_WINDOW_TEXT_SIZE_LIMITS,
} from "./schema";
export type { UiPreferences } from "./schema";
export { usePreference } from "./store";
export { loadPreferences } from "./storage";
export {
  fastStartPreferenceText,
  sessionPreferenceText,
  timerWindowPreferenceText,
} from "./PreferenceDescription";
export type {
  FastStartPreferenceLabel,
  FastStartPreferenceText,
  SessionPreferenceLabel,
  SessionPreferenceText,
  TimerWindowPreferenceLabel,
  TimerWindowPreferenceText,
} from "./PreferenceDescription";
