import type { UiPreferences } from "../schema";

export interface ShortcutPreferenceLabel {
  title: string;
  description: string;
}

export type ShortcutPreferenceText = {
  [K in keyof UiPreferences["shortcuts"]]: ShortcutPreferenceLabel;
};

export const shortcutPreferenceText: ShortcutPreferenceText = {
  openPalette: {
    title: "Open command palette",
    description: "Show or hide the command palette.",
  },
  navOverview: {
    title: "Go to Overview",
    description: "Open the Overview page.",
  },
  navSessions: {
    title: "Go to Sessions",
    description: "Open the Sessions page.",
  },
  navStatistics: {
    title: "Go to Statistics",
    description: "Open the Statistics page.",
  },
  navActivities: {
    title: "Go to Activities",
    description: "Open the Activities page.",
  },
  navSettings: {
    title: "Go to Settings",
    description: "Open the Settings page.",
  },
  createActivity: {
    title: "Create new activity",
    description: "Open the form for a new activity.",
  },
  createRecord: {
    title: "Create session record",
    description: "Open the form to add a completed session to your history.",
  },
  startSession: {
    title: "Start focus session",
    description: "Start a new focus session and apply the fast-start preferences.",
  },
  togglePause: {
    title: "Pause or resume focus session",
    description: "Toggle pause for the current active session.",
  },
  endSession: {
    title: "End focus session",
    description: "Stop the current active session.",
  },
  toggleFullscreen: {
    title: "Toggle fullscreen",
    description: "Enter or exit fullscreen mode.",
  },
};
