/** Portable representation of one keyboard shortcut stored in preferences. */
export interface ShortcutBinding {
  /** `KeyboardEvent.key` value; case-insensitive for single characters. */
  key: string;
  ctrl: boolean;
  alt: boolean;
  shift: boolean;
}

export function normalizeShortcutKey(key: string): string {
  return (key === " " ? "Space" : key).toLowerCase();
}

export function isSameShortcut(
  left: ShortcutBinding,
  right: ShortcutBinding,
): boolean {
  return (
    normalizeShortcutKey(left.key) === normalizeShortcutKey(right.key) &&
    left.ctrl === right.ctrl &&
    left.alt === right.alt &&
    left.shift === right.shift
  );
}

export function matchesShortcut(
  event: KeyboardEvent,
  shortcut: ShortcutBinding,
): boolean {
  return (
    normalizeShortcutKey(event.key) === normalizeShortcutKey(shortcut.key) &&
    event.ctrlKey === shortcut.ctrl &&
    event.altKey === shortcut.alt &&
    event.shiftKey === shortcut.shift &&
    !event.metaKey
  );
}

export function formatShortcut(shortcut: ShortcutBinding): string {
  const modifiers: string[] = [];
  if (shortcut.ctrl) modifiers.push("Ctrl");
  if (shortcut.alt) modifiers.push("Alt");
  if (shortcut.shift) modifiers.push("Shift");

  const key = shortcut.key === " " ? "Space" : shortcut.key;
  const displayKey = key.length === 1 ? key.toUpperCase() : key;
  return [...modifiers, displayKey].join("+");
}

/** Whether keyboard events from this target belong to a text field. */
export function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;

  return (
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  );
}
