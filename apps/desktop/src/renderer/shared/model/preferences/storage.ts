import { preferencesSchema, type UiPreferences } from "./schema";

export const STORAGE_KEY = "tempus.uiPreferences";

export function loadPreferences(): UiPreferences {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const saved: unknown = raw === null ? {} : JSON.parse(raw);
    return preferencesSchema.parse(saved);
  } catch {
    // Unreadable storage or malformed JSON falls back to the schema defaults.
    return preferencesSchema.parse({});
  }
}

export function savePreferences(preferences: UiPreferences) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  } catch {
    // The current window can still use the preferences in memory.
  }
}
