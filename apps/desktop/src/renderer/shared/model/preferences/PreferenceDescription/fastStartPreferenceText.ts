import type { UiPreferences } from "../schema";

export interface FastStartPreferenceLabel {
  title: string;
  description: string;
}

export type FastStartPreferenceText = {
  [K in keyof UiPreferences["fastStart"]]: FastStartPreferenceLabel;
};

export const fastStartPreferenceText: FastStartPreferenceText = {
  routeToSessions: {
    title: "Route to Sessions page after Start now",
    description:
      "Open the Sessions page when the sidebar’s Start now button creates a focus session.",
  },
  fullscreen: {
    title: "Enter fullscreen after Start now",
    description:
      "Switch the window to fullscreen when the sidebar’s Start now button creates a focus session.",
  },
};
