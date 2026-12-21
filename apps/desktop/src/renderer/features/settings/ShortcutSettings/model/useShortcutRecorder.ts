import { useEffect } from "react";
import {
  isSameShortcut,
  type ShortcutBinding,
} from "@/shared/lib/utils/shortcut";
import {
  shortcutPreferenceText,
  type ShortcutAction,
} from "@/shared/model/preferences";

const MODIFIER_KEYS = new Set(["Control", "Shift", "Alt", "Meta"]);
const FUNCTION_KEY_PATTERN = /^F([1-9]|1[0-9]|2[0-4])$/i;

interface ShortcutRecorderOptions {
  /** Action currently waiting for a key combination, or null when idle. */
  recording: ShortcutAction | null;
  shortcuts: Record<ShortcutAction, ShortcutBinding>;
  onCapture: (action: ShortcutAction, shortcut: ShortcutBinding) => void;
  onError: (message: string) => void;
  onCancel: () => void;
}

/** Listens for the next key combination while a shortcut row is recording. */
export function useShortcutRecorder({
  recording,
  shortcuts,
  onCapture,
  onError,
  onCancel,
}: ShortcutRecorderOptions) {
  useEffect(() => {
    if (!recording) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // Stop here so recording does not trigger app hotkeys or browser defaults.
      event.preventDefault();
      event.stopImmediatePropagation();
      if (event.repeat) return;

      if (event.key === "Escape") {
        onCancel();
        return;
      }

      // Wait for the first non-modifier key of the combination.
      if (MODIFIER_KEYS.has(event.key)) return;

      if (event.metaKey) {
        onError("The Windows or Command key cannot be used in shortcuts.");
        return;
      }

      const shortcut: ShortcutBinding = {
        key: event.key === " " ? "Space" : event.key,
        ctrl: event.ctrlKey,
        alt: event.altKey,
        shift: event.shiftKey,
      };

      const hasModifier = shortcut.ctrl || shortcut.alt || shortcut.shift;
      if (!hasModifier && !FUNCTION_KEY_PATTERN.test(shortcut.key)) {
        onError("Add Ctrl, Alt, or Shift, or use a function key.");
        return;
      }

      const conflict = (Object.keys(shortcuts) as ShortcutAction[]).find(
        (action) =>
          action !== recording &&
          isSameShortcut(shortcuts[action], shortcut),
      );
      if (conflict) {
        onError(`Already used by "${shortcutPreferenceText[conflict].title}".`);
        return;
      }

      onCapture(recording, shortcut);
    };

    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [recording, shortcuts, onCapture, onError, onCancel]);
}
