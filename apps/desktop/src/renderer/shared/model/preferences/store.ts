import { useSyncExternalStore } from "react";
import type { UiPreferences } from "./schema";
import { loadPreferences, savePreferences, STORAGE_KEY } from "./storage";

export type PreferenceGroup = keyof UiPreferences;
export type PreferenceKey<Group extends PreferenceGroup> = keyof UiPreferences[Group];

// Load once per renderer so every component shares the same preference state.
let preferences = loadPreferences();
const listeners = new Set<() => void>();

// Preferences live in localStorage, which is shared by all windows. Reload when
// another window changes them so open windows react immediately.
window.addEventListener("storage", (event) => {
  if (event.key !== STORAGE_KEY) return;
  preferences = loadPreferences();
  listeners.forEach((listener) => listener());
});

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setPreference<Group extends PreferenceGroup, Key extends PreferenceKey<Group>>(
  group: Group,
  key: Key,
  value: UiPreferences[Group][Key],
) {
  const groupPreferences = preferences[group];
  if (groupPreferences[key] === value) return;

  preferences = { ...preferences, [group]: { ...groupPreferences, [key]: value } };
  savePreferences(preferences);
  // Notify subscribers in the same renderer after updating the shared value.
  listeners.forEach((listener) => listener());
}

/**
 * Subscribes to one preference and returns its current value and setter.
 * The setter updates the interface immediately and saves the choice when storage is available.
 *
 * @param group - The group defined in the preferences schema.
 * @param key - The preference within that group.
 * @example
 * ```tsx
 * import { usePreference } from "@/shared/model/preferences";
 *
 * export function SessionFormToggle() {
 *   const [showForm, setShowForm] = usePreference("sessions", "showForm");
 *
 *   return (
 *     <button type="button" onClick={() => setShowForm(!showForm)}>
 *       {showForm ? "Hide form" : "Show form"}
 *     </button>
 *   );
 * }
 * ```
 */
export function usePreference<Group extends PreferenceGroup, Key extends PreferenceKey<Group>>(
  group: Group,
  key: Key,
) {
  // A single field as the snapshot lets React skip renders when that field stays the same.
  const value = useSyncExternalStore(subscribe, () => preferences[group][key]);
  const setValue = (nextValue: UiPreferences[Group][Key]) => setPreference(group, key, nextValue);
  return [value, setValue] as const;
}

/** Subscribes to a whole preference group and returns its current values. */
export function usePreferences<Group extends PreferenceGroup>(group: Group): UiPreferences[Group] {
  return useSyncExternalStore(subscribe, () => preferences[group]);
}
