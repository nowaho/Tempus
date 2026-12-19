import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { formatClockTime } from "@/shared/lib/utils/formatDate";
import { Button } from "@/shared/ui";
import { ROW_HEIGHT, timelineRanges, toPercent, type TimelineRange } from "../model/timeline";

interface RootProps {
  titleId: string;
  busy?: boolean;
  className?: string;
  children: ReactNode;
}

export function Root({ titleId, busy, className, children }: RootProps) {
  return (
    <section
      aria-label="Session timeline"
      aria-labelledby={titleId}
      aria-busy={busy ? "true" : undefined}
      className={cn("min-w-0 rounded-2xl border border-border bg-background p-5", className)}
    >
      {children}
    </section>
  );
}

interface HeaderProps {
  titleId: string;
  title: string;
  children: ReactNode;
}

export function Header({ titleId, title, children }: HeaderProps) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <h2 id={titleId} className="text-lg font-semibold">
        {title}
      </h2>
      {children}
    </div>
  );
}

interface NavigationControlsProps {
  start: number;
  end: number;
  endIsDayEnd: boolean;
  canGoBack: boolean;
  canGoForward: boolean;
  isOffsetApplied: boolean;
  onShift: (hours: number) => void;
  onReset: () => void;
}

export function NavigationControls({
  start,
  end,
  endIsDayEnd,
  canGoBack,
  canGoForward,
  isOffsetApplied,
  onShift,
  onReset,
}: NavigationControlsProps) {
  return (
    <div role="group" aria-label="Navigate within today" className="flex flex-wrap items-center gap-2">
      <Button
        variant="outline"
        size="icon"
        aria-label="Back one hour"
        disabled={!canGoBack}
        onClick={() => onShift(-1)}
      >
        <ChevronLeft className="size-4" />
      </Button>
      <span aria-live="polite" className="min-w-24 text-center text-xs tabular-nums">
        {formatClockTime(start)} – {endIsDayEnd ? "24:00" : formatClockTime(end)}
      </span>
      <Button
        variant="outline"
        size="icon"
        aria-label="Forward one hour"
        disabled={!canGoForward}
        onClick={() => onShift(1)}
      >
        <ChevronRight className="size-4" />
      </Button>
      <Button variant="ghost" disabled={!isOffsetApplied} onClick={onReset}>
        Now
      </Button>
    </div>
  );
}

interface RangeSwitcherProps {
  range: TimelineRange;
  onChange: (range: TimelineRange) => void;
}

export function RangeSwitcher({ range, onChange }: RangeSwitcherProps) {
  return (
    <div role="group" aria-label="Timeline period" className="flex gap-1 rounded-lg bg-muted p-1">
      {timelineRanges.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={range === option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            "rounded-md px-3 py-1.5 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            range === option.value
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Viewport({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[560px] px-3 pb-6 pt-7">{children}</div>
    </div>
  );
}

export function Track({ rows, children }: { rows: number; children: ReactNode }) {
  return (
    <div className="relative" style={{ height: rows * ROW_HEIGHT + 12 }}>
      {children}
    </div>
  );
}

interface TickMarksProps {
  ticks: number[];
  labelStep: number;
  start: number;
  end: number;
  endIsDayEnd: boolean;
}

export function TickMarks({ ticks, labelStep, start, end, endIsDayEnd }: TickMarksProps) {
  return (
    <>
      {ticks.map((tick, index) => {
        const first = index === 0;
        const last = index === ticks.length - 1;

        return (
          <div
            key={tick}
            className="pointer-events-none absolute inset-y-0 border-l border-muted-foreground/30"
            style={{ left: toPercent(tick, start, end) }}
          >
            {(first || last || index % labelStep === 0) && (
              <span
                className={cn(
                  "absolute top-full mt-2 whitespace-nowrap text-[10px] text-muted-foreground",
                  first ? "left-0" : last ? "right-0" : "-translate-x-1/2",
                )}
              >
                {endIsDayEnd && tick === end ? "24:00" : formatClockTime(tick)}
              </span>
            )}
          </div>
        );
      })}
    </>
  );
}

interface EmptyStateProps {
  isLoading: boolean;
  error: Error | null;
}

export function EmptyState({ isLoading, error }: EmptyStateProps) {
  const message = error
    ? `Could not load sessions. ${error.message}`
    : isLoading
      ? "Loading sessions…"
      : "No sessions in this period";

  return (
    <p className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
      {message}
    </p>
  );
}

export function NowMarker({ position, time }: { position: string; time: number }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 z-20 border-l border-danger"
      style={{ left: position }}
    >
      <span className="absolute -top-6 right-0 rounded bg-danger px-1 py-0.5 text-[10px] font-semibold text-white">
        {formatClockTime(time)}
      </span>
    </div>
  );
}
