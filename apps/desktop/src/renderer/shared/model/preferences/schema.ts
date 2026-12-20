import { z } from "zod/mini";

export const SESSION_TIMER_TEXT_SIZE_LIMITS = { min: 32, max: 325 } as const;
export const TIMER_WINDOW_TEXT_SIZE_LIMITS = { min: 16, max: 120 } as const;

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

// Parse missing or invalid groups as empty objects to apply their field defaults.
export const preferencesSchema = z.object({
  sessions: z.catch(sessionsSchema, () => sessionsSchema.parse({})),
  sidebar: z.catch(sidebarSchema, () => sidebarSchema.parse({})),
  fastStart: z.catch(fastStartSchema, () => fastStartSchema.parse({})),
  timerWindow: z.catch(timerWindowSchema, () => timerWindowSchema.parse({})),
});

// /** All top-level group keys: "sessions" | "sidebar" */
// export type UiPreferenceGroup = keyof UiPreferences;
//
// /** All option keys across every group: "showForm" | "timerTextSize" | "compact" | … */
// export type UiPreferenceKey = {
//   [G in UiPreferenceGroup]: keyof UiPreferences[G];
// }[UiPreferenceGroup];
export type UiPreferences = z.infer<typeof preferencesSchema>;
