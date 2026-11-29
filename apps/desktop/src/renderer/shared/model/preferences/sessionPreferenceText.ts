import { SESSION_TIMER_TEXT_SIZE_LIMITS } from "./schema";

const { min, max } = SESSION_TIMER_TEXT_SIZE_LIMITS;

export const sessionPreferenceText = {
  showSidebarInSessionsFullscreen: {
    title: "Show sidebar in Sessions fullscreen",
    description: "Keep the sidebar available for navigation while Sessions is fullscreen.",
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
  timerTextSize: {
    title: "Timer text size (px)",
    description: `Resize the countdown text (${min}–${max} px).`,
  },
} as const;
