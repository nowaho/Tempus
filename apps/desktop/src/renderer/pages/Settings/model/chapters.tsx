import type { ComponentType } from "react";
import { FastStartPreference } from "@/widgets/FastStartPreference";
import { SessionsPreference } from "@/widgets/SessionsPreference";
import { ShortcutSettings, TimerWindowSettings } from "@/features/settings";

export interface SettingsChapterConfig {
  id: string;
  title: string;
  Widget: ComponentType;
}

export const settingsChapters: readonly SettingsChapterConfig[] = [
  { id: "sessions", title: "Sessions", Widget: SessionsPreference },
  { id: "mini-timer", title: "Mini timer", Widget: TimerWindowSettings },
  { id: "fast-start", title: "Fast start", Widget: FastStartPreference },
  { id: "shortcuts", title: "Shortcuts", Widget: ShortcutSettings },
];
