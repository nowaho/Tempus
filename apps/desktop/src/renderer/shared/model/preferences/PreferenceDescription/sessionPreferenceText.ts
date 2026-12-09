import {
  SESSION_TIMER_TEXT_SIZE_LIMITS,
  type UiPreferences,
} from "../schema";

const { min, max } = SESSION_TIMER_TEXT_SIZE_LIMITS;

export interface SessionPreferenceLabel {
  title: string;
  description: string;
}

export type SessionPreferenceText = {
  [K in keyof UiPreferences["sessions"]]: SessionPreferenceLabel;
};

export const sessionPreferenceText: SessionPreferenceText = {
  showSidebarInSessionsFullscreen: {
    title: "Show sidebar in fullscreen",
    description: "Keep the sidebar available for navigation while page Sessions is fullscreen.",
  },
  showForm: {
    title: "Show session form",
    description: "Display the form for editing the session’s activity, title, and description.",
  },
  showTimerControls: {
    title: "Show pause, resume, and stop buttons",
    description: "Make the countdown controls available below the large timer.",
  },
  showPauseDuration: {
    title: "Show pause duration",
    description: "Display the pause time beneath the large timer.",
  },
  selectFirstActiveSession: {
    title: "Select first active session",
    description: "Automatically open the first active session instead of starting on the new session form.",
  },
  timerTextSize: {
    title: "Timer text size (px)",
    description: `Resize the countdown text (${min}–${max} px).`,
  },
};
