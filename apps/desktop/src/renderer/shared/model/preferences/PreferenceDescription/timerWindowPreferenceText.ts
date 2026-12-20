import {
  TIMER_WINDOW_TEXT_SIZE_LIMITS,
  type UiPreferences,
} from "../schema";

export interface TimerWindowPreferenceLabel {
  title: string;
  description: string;
}

export type TimerWindowPreferenceText = {
  [K in keyof UiPreferences["timerWindow"]]: TimerWindowPreferenceLabel;
};

export const timerWindowPreferenceText: TimerWindowPreferenceText = {
  textSize: {
    title: "Mini timer text size (px)",
    description: `Resize the mini timer countdown text (${TIMER_WINDOW_TEXT_SIZE_LIMITS.min}–${TIMER_WINDOW_TEXT_SIZE_LIMITS.max} px). The window fits itself to the text.`,
  },
};
