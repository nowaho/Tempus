import { useEffect } from "react";
import {
  isEditableTarget,
  matchesShortcut,
} from "@/shared/lib/utils/shortcut";
import type {
  PaletteCommand,
  PaletteSection,
  PaletteShortcut,
} from "./types";

interface CommandPaletteHotkeysOptions {
  sections: PaletteSection[];
  openShortcut: PaletteShortcut;
  onToggle: () => void;
  onRun: (command: PaletteCommand) => void;
}

function findShortcutCommand(
  sections: PaletteSection[],
  event: KeyboardEvent,
): PaletteCommand | null {
  for (const section of sections) {
    for (const item of section.items) {
      if (!item.shortcut || !matchesShortcut(event, item.shortcut)) continue;
      if (item.when && !item.when()) continue;
      return item;
    }
  }
  return null;
}

/** Registers the palette toggle and the shortcuts declared in the command config. */
export function useCommandPaletteHotkeys({
  sections,
  openShortcut,
  onToggle,
  onRun,
}: CommandPaletteHotkeysOptions) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (matchesShortcut(event, openShortcut)) {
        event.preventDefault();
        onToggle();
        return;
      }

      // Action shortcuts must not steal keys such as Ctrl+A while typing.
      if (isEditableTarget(event.target)) return;

      const command = findShortcutCommand(sections, event);
      if (!command) return;

      event.preventDefault();
      onRun(command);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sections, openShortcut, onToggle, onRun]);
}
