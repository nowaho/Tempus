import { z } from "zod/mini";
import type { ShortcutBinding } from "@/shared/lib/utils/shortcut";

export type { ShortcutBinding } from "@/shared/lib/utils/shortcut";

export const SESSION_TIMER_TEXT_SIZE_LIMITS = { min: 32, max: 325 } as const;
export const TIMER_WINDOW_TEXT_SIZE_LIMITS = { min: 16, max: 120 } as const;

function shortcut(
  key: string,
  ctrl = false,
  alt = false,
  shift = false,
): ShortcutBinding {
  return { key, ctrl, alt, shift };
}

export const DEFAULT_SHORTCUTS = {
  openPalette: shortcut("k", true),
  navOverview: shortcut("1", true),
  navSessions: shortcut("2", true),
  navStatistics: shortcut("3", true),
  navActivities: shortcut("4", true),
  navSettings: shortcut("5", true),
  createActivity: shortcut("a", true),
  createRecord: shortcut("n", false, true),
  startSession: shortcut("s", true),
  togglePause: shortcut("p", true),
  endSession: shortcut("e", true),
  toggleFullscreen: shortcut("F11"),
} satisfies Record<string, ShortcutBinding>;

const shortcutBindingSchema = z.object({
  key: z.string().check(z.minLength(1)),
  ctrl: z.boolean(),
  alt: z.boolean(),
  shift: z.boolean(),
});

function shortcutField(defaultValue: ShortcutBinding) {
  return z.catch(shortcutBindingSchema, defaultValue);
}

const shortcutsSchema = z.object({
  openPalette: shortcutField(DEFAULT_SHORTCUTS.openPalette),
  navOverview: shortcutField(DEFAULT_SHORTCUTS.navOverview),
  navSessions: shortcutField(DEFAULT_SHORTCUTS.navSessions),
  navStatistics: shortcutField(DEFAULT_SHORTCUTS.navStatistics),
  navActivities: shortcutField(DEFAULT_SHORTCUTS.navActivities),
  navSettings: shortcutField(DEFAULT_SHORTCUTS.navSettings),
  createActivity: shortcutField(DEFAULT_SHORTCUTS.createActivity),
  createRecord: shortcutField(DEFAULT_SHORTCUTS.createRecord),
  startSession: shortcutField(DEFAULT_SHORTCUTS.startSession),
  togglePause: shortcutField(DEFAULT_SHORTCUTS.togglePause),
  endSession: shortcutField(DEFAULT_SHORTCUTS.endSession),
  toggleFullscreen: shortcutField(DEFAULT_SHORTCUTS.toggleFullscreen),
});

// Each field's fallback is its default for missing or invalid saved values.
const sessionsSchema = z.object({
  showSidebarInSessionsFullscreen: z.catch(z.boolean(), false),
  showForm: z.catch(z.boolean(), true),
  showTimerControls: z.catch(z.boolean(), true),
  showPauseDuration: z.catch(z.boolean(), true),
  selectFirstActiveSession: z.catch(z.boolean(), true),
  timerTextSize: z.catch(
    z.int().check(
      z.minimum(SESSION_TIMER_TEXT_SIZE_LIMITS.min),
      z.maximum(SESSION_TIMER_TEXT_SIZE_LIMITS.max),
    ),
    128,
  ),
});

const sidebarSchema = z.object({
  compact: z.catch(z.boolean(), false),
});

const fastStartSchema = z.object({
  routeToSessions: z.catch(z.boolean(), true),
  fullscreen: z.catch(z.boolean(), false),
});

const timerWindowSchema = z.object({
  textSize: z.catch(
    z.int().check(
      z.minimum(TIMER_WINDOW_TEXT_SIZE_LIMITS.min),
      z.maximum(TIMER_WINDOW_TEXT_SIZE_LIMITS.max),
    ),
    36,
  ),
  resizeToText: z.catch(z.boolean(), true),
});

const mcpPreferencesSchema = z.object({
  backgroundMcp: z.catch(z.boolean(), false),
});

// Parse missing or invalid groups as empty objects to apply their field defaults.
export const preferencesSchema = z.object({
  sessions: z.catch(sessionsSchema, () => sessionsSchema.parse({})),
  sidebar: z.catch(sidebarSchema, () => sidebarSchema.parse({})),
  fastStart: z.catch(fastStartSchema, () => fastStartSchema.parse({})),
  timerWindow: z.catch(timerWindowSchema, () => timerWindowSchema.parse({})),
  shortcuts: z.catch(shortcutsSchema, () => shortcutsSchema.parse({})),
  mcp: z.catch(mcpPreferencesSchema, () => mcpPreferencesSchema.parse({})),
});

export type UiPreferences = z.infer<typeof preferencesSchema>;
export type ShortcutAction = keyof UiPreferences["shortcuts"];
