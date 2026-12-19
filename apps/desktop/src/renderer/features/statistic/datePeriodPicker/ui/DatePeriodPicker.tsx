import { useRef, useState } from "react";
import { CalendarIcon, CheckIcon, ChevronDownIcon } from "lucide-react";
import type { DateRange } from "react-day-picker";
import type { PeriodRange } from "@/entities/Statistic";
import { cn } from "@/shared/lib/utils";
import {
  Button,
  Calendar,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/shared/ui";
import {
  formatPeriodRange,
  fromDateRange,
  getCalendarDefaultMonth,
  isSamePeriodRange,
  PERIOD_PRESETS,
  toDateRange,
} from "../model";

export interface DatePeriodPickerProps {
  range: PeriodRange;
  onChange: (range: PeriodRange) => void;
  className?: string;
}

export function DatePeriodPicker({
  range,
  onChange,
  className,
}: DatePeriodPickerProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<DateRange | undefined>(() =>
    toDateRange(range),
  );
  const draftRef = useRef<DateRange | undefined>(draft);

  const updateDraft = (nextDraft: DateRange | undefined) => {
    draftRef.current = nextDraft;
    setDraft(nextDraft);
  };

  const presetRanges = PERIOD_PRESETS.map((preset) => ({
    preset,
    range: preset.getRange(),
  }));
  const activePreset = presetRanges.find(({ range: presetRange }) =>
    isSamePeriodRange(presetRange, range),
  );
  const triggerLabel = activePreset?.preset.label ?? formatPeriodRange(range);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);

    if (nextOpen) {
      updateDraft(toDateRange(range));
      return;
    }

    // Calendar edits are staged in `draft`; apply them only when the popover
    // closes (outside click / blur / Escape), not on every day click.
    const draftRange = draftRef.current;
    const nextRange = draftRange ? fromDateRange(draftRange) : null;
    if (nextRange && !isSamePeriodRange(nextRange, range)) {
      onChange(nextRange);
    }
  };

  const handlePresetClick = (nextRange: PeriodRange) => {
    updateDraft(toDateRange(nextRange));
    onChange(nextRange);
    setOpen(false);
  };

  const handleCalendarSelect = (nextDraft: DateRange | undefined) => {
    updateDraft(nextDraft);
  };

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "relative min-w-[260px] justify-center rounded-2xl border-border bg-surface px-10 py-2.5 text-center text-base font-normal text-foreground hover:bg-[var(--secondary)]",
            className,
          )}
          aria-label={`Statistics period: ${triggerLabel}`}
        >
          <CalendarIcon className="absolute left-4 size-4 text-[var(--foreground-secondary)]" />
          <span className="truncate">{triggerLabel}</span>
          <ChevronDownIcon className="absolute right-4 size-4 text-[var(--foreground-secondary)]" />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align="center"
        sideOffset={8}
        className="w-auto max-w-[calc(100vw-2rem)] overflow-x-auto p-0"
      >
        <div className="flex flex-col sm:flex-row">
          <div className="flex shrink-0 flex-col gap-1 border-b border-border p-2 sm:w-44 sm:border-r sm:border-b-0">
            <p className="px-2 py-1 text-xs font-medium text-muted-foreground">
              Presets
            </p>
            {presetRanges.map(({ preset, range: presetRange }) => {
              const isActive = activePreset?.preset.id === preset.id;

              return (
                <Button
                  key={preset.id}
                  variant="ghost"
                  size="sm"
                  className={cn(
                    "h-9 w-full justify-start gap-2 rounded-lg px-3 py-2 text-sm font-normal",
                    isActive && "bg-accent text-accent-foreground",
                  )}
                  onClick={() => handlePresetClick(presetRange)}
                >
                  {preset.label}
                  {isActive && <CheckIcon className="ml-auto size-4" />}
                </Button>
              );
            })}
          </div>

          <Calendar
            mode="range"
            selected={draft}
            onSelect={handleCalendarSelect}
            defaultMonth={getCalendarDefaultMonth(draft) ?? new Date(range.from)}
            numberOfMonths={2}
            className="p-3"
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}
