import {
  BarChart3Icon,
  CalendarPlusIcon,
  CirclePlusIcon,
  ClockIcon,
  CompassIcon,
  MaximizeIcon,
  MinimizeIcon,
  PauseIcon,
  PlayIcon,
  SettingsIcon,
  SquareIcon,
  ActivityIcon,
} from "lucide-react";
import { ROUTES } from "@/shared/model/routes";
import type { PaletteCommandDeps, PaletteSection } from "./types";

/**
 * Builds the static palette sections. Actions and shortcuts share one config,
 * so the label shown in the palette always matches the registered hotkey.
 */
export function getPaletteCommands(deps: PaletteCommandDeps): PaletteSection[] {
  const { session, shortcuts } = deps;
  const hasActiveSession = session !== null;

  return [
    {
      id: "navigation",
      title: "Navigation",
      items: [
        {
          id: "nav-overview",
          title: "Go to Overview",
          icon: CompassIcon,
          shortcut: shortcuts.navOverview,
          keywords: ["overview", "home", "dashboard"],
          run: () => deps.navigate(ROUTES.OVERVIEW),
        },
        {
          id: "nav-sessions",
          title: "Go to Sessions",
          icon: ClockIcon,
          shortcut: shortcuts.navSessions,
          keywords: ["sessions", "timeline", "history"],
          run: () => deps.navigate(ROUTES.SESSIONS),
        },
        {
          id: "nav-statistics",
          title: "Go to Statistics",
          icon: BarChart3Icon,
          shortcut: shortcuts.navStatistics,
          keywords: ["statistics", "analytics", "reports"],
          run: () => deps.navigate(ROUTES.STATISTICS),
        },
        {
          id: "nav-activities",
          title: "Go to Activities",
          icon: ActivityIcon,
          shortcut: shortcuts.navActivities,
          keywords: ["activities", "projects", "tasks"],
          run: () => deps.navigate(ROUTES.ACTIVITIES),
        },
        {
          id: "nav-settings",
          title: "Go to Settings",
          icon: SettingsIcon,
          shortcut: shortcuts.navSettings,
          keywords: ["settings", "preferences", "configuration"],
          run: () => deps.navigate(ROUTES.SETTINGS),
        },
      ],
    },
    {
      id: "create",
      title: "Create",
      items: [
        {
          id: "create-activity",
          title: "Create New Activity",
          icon: CirclePlusIcon,
          shortcut: shortcuts.createActivity,
          keywords: ["new", "activity", "add", "create"],
          run: deps.openCreateActivity,
        },
        {
          id: "create-record",
          title: "Create Session Record",
          icon: CalendarPlusIcon,
          shortcut: shortcuts.createRecord,
          keywords: ["new", "session", "record", "history", "add"],
          run: deps.openCreateRecord,
        },
      ],
    },
    {
      id: "focus",
      title: "Focus & Quick Actions",
      items: [
        {
          id: "action-start-session",
          title: "Start Focus Session",
          icon: PlayIcon,
          shortcut: shortcuts.startSession,
          keywords: ["start", "focus", "session", "now", "timer"],
          run: deps.startNow,
        },
        {
          id: "action-pause-session",
          title: session?.isPaused
            ? "Resume Focus Session"
            : "Pause Focus Session",
          icon: session?.isPaused ? PlayIcon : PauseIcon,
          shortcut: shortcuts.togglePause,
          keywords: ["pause", "resume", "focus", "session", "timer"],
          when: () => hasActiveSession,
          run: () => deps.session?.togglePause(),
        },
        {
          id: "action-end-session",
          title: "End Current Focus Session",
          icon: SquareIcon,
          shortcut: shortcuts.endSession,
          keywords: ["end", "stop", "finish", "focus", "session"],
          when: () => hasActiveSession,
          run: () => deps.session?.stop(),
        },
        {
          id: "action-toggle-fullscreen",
          title: deps.isFullScreen ? "Exit Fullscreen" : "Enter Fullscreen",
          icon: deps.isFullScreen ? MinimizeIcon : MaximizeIcon,
          shortcut: shortcuts.toggleFullscreen,
          keywords: ["fullscreen", "window", "toggle"],
          run: deps.toggleFullscreen,
        },
      ],
    },
  ];
}
