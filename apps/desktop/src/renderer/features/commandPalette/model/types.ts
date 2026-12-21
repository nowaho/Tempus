import type { LucideIcon } from "lucide-react";
import type { ShortcutBinding, UiPreferences } from "@/shared/model/preferences";

/** Keyboard combination that triggers a palette command. */
export type PaletteShortcut = ShortcutBinding;

export interface PaletteCommand {
  id: string;
  title: string;
  icon: LucideIcon;
  keywords?: string[];
  shortcut?: PaletteShortcut;
  /** Secondary text shown at the right edge of the palette row. */
  meta?: string;
  /** Hides the command while the returned value is false. */
  when?: () => boolean;
  run: () => void;
}

export interface PaletteSection {
  id: string;
  title: string;
  items: PaletteCommand[];
}

/** Actions the palette needs; kept as plain callbacks so the config stays pure. */
export interface PaletteCommandDeps {
  navigate: (path: string) => void;
  startNow: () => void;
  session: {
    isPaused: boolean;
    togglePause: () => void;
    stop: () => void;
  } | null;
  isFullScreen: boolean;
  toggleFullscreen: () => void;
  openCreateActivity: () => void;
  openCreateRecord: () => void;
  shortcuts: UiPreferences["shortcuts"];
}
