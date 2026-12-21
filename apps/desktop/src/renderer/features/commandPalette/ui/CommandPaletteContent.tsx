import { Fragment } from "react";
import {
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/shared/ui";
import { formatShortcut } from "@/shared/lib/utils/shortcut";
import { usePaletteSearch } from "../model/usePaletteSearch";
import type { PaletteCommand, PaletteSection } from "../model/types";

interface CommandPaletteContentProps {
  sections: PaletteSection[];
  onRun: (command: PaletteCommand) => void;
}

/**
 * Rendered inside `CommandDialog`, so it mounts only while the palette is open
 * and session/activity queries run on demand.
 */
export function CommandPaletteContent({
  sections,
  onRun,
}: CommandPaletteContentProps) {
  const searchSections = usePaletteSearch();

  const visibleSections = [...sections, ...searchSections]
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => !item.when || item.when()),
    }))
    .filter((section) => section.items.length > 0);

  return (
    <>
      <CommandInput placeholder="Type a command, or search sessions & activities..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        {visibleSections.map((section, index) => (
          <Fragment key={section.id}>
            {index > 0 && <CommandSeparator />}
            <CommandGroup heading={section.title}>
              {section.items.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <CommandItem
                    key={item.id}
                    value={item.id}
                    keywords={[item.title, ...(item.keywords ?? [])]}
                    onSelect={() => onRun(item)}
                  >
                    <ItemIcon className="mr-2 h-4 w-4" aria-hidden="true" />
                    <span>{item.title}</span>
                    {item.shortcut && (
                      <CommandShortcut>
                        {formatShortcut(item.shortcut)}
                      </CommandShortcut>
                    )}
                    {item.meta && (
                      <CommandShortcut>{item.meta}</CommandShortcut>
                    )}
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </Fragment>
        ))}
      </CommandList>
    </>
  );
}
