import { useCallback, useState } from "react";
import { CreateActivityDialog } from "@/features/ActivityForm";
import { NewRecordDialog, useNewRecord } from "@/features/SessionRecord";
import { CommandDialog } from "@/shared/ui";
import { usePreferences } from "@/shared/model/preferences";
import { useCommandPaletteHotkeys } from "../model/useCommandPaletteHotkeys";
import { usePaletteCommands } from "../model/usePaletteCommands";
import type { PaletteCommand } from "../model/types";
import { CommandPaletteContent } from "./CommandPaletteContent";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [createActivityOpen, setCreateActivityOpen] = useState(false);
  const shortcuts = usePreferences("shortcuts");
  const newRecord = useNewRecord();

  const openCreateActivity = useCallback(() => setCreateActivityOpen(true), []);

  const sections = usePaletteCommands(shortcuts, {
    openCreateActivity,
    openCreateRecord: newRecord.openDialog,
  });

  const toggle = useCallback(() => setOpen((prev) => !prev), []);

  const handleRun = useCallback((command: PaletteCommand) => {
    setOpen(false);
    command.run();
  }, []);

  useCommandPaletteHotkeys({
    sections,
    openShortcut: shortcuts.openPalette,
    onToggle: toggle,
    onRun: handleRun,
  });

  return (
    <>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Command Palette"
        description="Search commands, sessions, or activities"
      >
        <CommandPaletteContent sections={sections} onRun={handleRun} />
      </CommandDialog>
      <CreateActivityDialog
        open={createActivityOpen}
        onOpenChange={setCreateActivityOpen}
      />
      <NewRecordDialog {...newRecord} />
    </>
  );
}
