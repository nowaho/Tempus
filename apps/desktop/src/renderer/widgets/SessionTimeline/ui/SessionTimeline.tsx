import { useEffect, useId, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Session } from "@/entities/Session";
import { cn } from "@/shared/lib/utils";
import { formatClockTime, formatDate } from "@/shared/lib/utils/formatDate";
import { formatTime } from "@/shared/lib/utils/formatTime";
import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/shared/ui";
import {
  HOUR, ROW_HEIGHT, getDayBounds, getTicks, getWindow, layoutSessions, timelineRanges,
  type TimelineItem, type TimelineRange,
} from "../model/timeline";
import { useTimelineSessions } from "../model/useTimelineSessions";

export interface SessionTimelineProps {
  /** Controlled period; omit to manage it internally. */
  range?: TimelineRange;
  onRangeChange?: (range: TimelineRange) => void;
  onSessionClick?: (session: Session) => void;
  showRangeControls?: boolean;
  showNavigation?: boolean;
  className?: string;
}

function SessionBar({ item, now, onSessionClick }: { item: TimelineItem; now: number; onSessionClick?: (session: Session) => void }) {
  const { session, row, left, width } = item;
  const seconds = Math.floor(Math.max(0, (session.endedAt ?? now) - session.startedAt) / 1000);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={() => onSessionClick?.(session)}
          aria-label={`${session.title}, ${formatDate(session.startedAt)}`}
          className="absolute z-10 h-7 overflow-hidden rounded-lg px-2 text-left text-xs font-semibold text-white shadow-sm focus-visible:z-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          style={{ left: `${left}%`, width: `${width}%`, top: row * ROW_HEIGHT, backgroundColor: session.activity?.color || "#737373" }}
        >
          <span className="block truncate [text-shadow:var(--text-shadow-on-color)]">{session.title}</span>
        </button>
      </TooltipTrigger>
      <TooltipContent>
        <p className="break-words font-semibold">{session.title}</p>
        <p className="mt-1">{session.activity?.name ?? "No activity"}</p>
        {session.description && <p className="mt-1 whitespace-pre-wrap break-words">{session.description}</p>}
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
          <dt>Start</dt><dd>{formatDate(session.startedAt)}</dd>
          <dt>End</dt><dd>{session.endedAt === null ? "In progress" : formatDate(session.endedAt)}</dd>
          <dt>Duration</dt><dd>{formatTime(seconds)}</dd>
        </dl>
      </TooltipContent>
    </Tooltip>
  );
}

export function SessionTimeline({
  range: controlledRange,
  onRangeChange,
  onSessionClick,
  showRangeControls = true,
  showNavigation = true,
  className,
}: SessionTimelineProps) {
  const titleId = useId();
  const [now, setNow] = useState(Date.now);
  const [ownRange, setOwnRange] = useState<TimelineRange>("day");
  const [offset, setOffset] = useState<number | null>(null);
  const range = controlledRange ?? ownRange;

  useEffect(() => {
    const update = () => setNow(Date.now());
    const interval = window.setInterval(update, 1000);
    window.addEventListener("focus", update);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", update);
    };
  }, []);

  const changeRange = (next: TimelineRange) => {
    if (controlledRange === undefined) setOwnRange(next);
    onRangeChange?.(next);
  };

  const { sessions, isLoading, error } = useTimelineSessions(now);
  const { dayStart, dayEnd } = getDayBounds(now);
  const { start, end } = getWindow(range, now, offset);
  const { items, rows } = layoutSessions(sessions, start, end, now);
  const ticks = getTicks(start, end);
  const canGoBack = range !== "day" && start > dayStart;
  const canGoForward = range !== "day" && end < dayEnd;
  const labelStep = range === "8h" ? 1 : range === "16h" ? 2 : 3;
  const endLabel = end === dayEnd ? "24:00" : formatClockTime(end);
  const pct = (time: number) => `${((time - start) / (end - start)) * 100}%`;
  const shift = (hours: number) => {
    const next = Math.min(dayEnd - (end - start), Math.max(dayStart, start + hours * HOUR));
    setOffset((next - dayStart) / HOUR);
  };

  return (
    <section aria-label="Session timeline" aria-labelledby={titleId} aria-busy={isLoading ? "true" : undefined} className={cn("min-w-0 rounded-2xl border border-border bg-background p-5", className)}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 id={titleId} className="text-lg font-semibold">{range === "day" ? "Today's timeline" : "Session timeline"}</h2>
        {showNavigation && range !== "day" && (
          <div role="group" aria-label="Navigate within today" className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="icon" aria-label="Back one hour" disabled={!canGoBack} onClick={() => shift(-1)}>
              <ChevronLeft className="size-4" />
            </Button>
            <span aria-live="polite" className="min-w-24 text-center text-xs tabular-nums">{formatClockTime(start)} – {endLabel}</span>
            <Button variant="outline" size="icon" aria-label="Forward one hour" disabled={!canGoForward} onClick={() => shift(1)}>
              <ChevronRight className="size-4" />
            </Button>
            <Button variant="ghost" disabled={offset === null} onClick={() => setOffset(null)}>Now</Button>
          </div>
        )}
        {showRangeControls && (
          <div role="group" aria-label="Timeline period" className="flex gap-1 rounded-lg bg-muted p-1">
            {timelineRanges.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={range === option.value}
                onClick={() => changeRange(option.value)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  range === option.value ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[560px] px-3 pb-6 pt-7">
          <div className="relative" style={{ height: rows * ROW_HEIGHT + 12 }}>
            {ticks.map((tick, index) => {
              const first = index === 0;
              const last = index === ticks.length - 1;
              return (
                <div key={tick} className="pointer-events-none absolute inset-y-0 border-l border-muted-foreground/30" style={{ left: pct(tick) }}>
                  {(first || last || index % labelStep === 0) && (
                    <span className={cn("absolute top-full mt-2 whitespace-nowrap text-[10px] text-muted-foreground", first ? "left-0" : last ? "right-0" : "-translate-x-1/2")}>
                      {end === dayEnd && tick === end ? "24:00" : formatClockTime(tick)}
                    </span>
                  )}
                </div>
              );
            })}
            <TooltipProvider>
              {items.map((item) => <SessionBar key={item.session.id} item={item} now={now} onSessionClick={onSessionClick} />)}
            </TooltipProvider>
            {items.length === 0 && (
              <p className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
                {error
                  ? `Could not load sessions. ${error.message}`
                  : isLoading
                    ? "Loading sessions…"
                    : "No sessions in this period"}
              </p>
            )}
            {now >= start && now <= end && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 z-20 border-l border-danger" style={{ left: pct(now) }}>
                <span className="absolute -top-6 right-0 rounded bg-danger px-1 py-0.5 text-[10px] font-semibold text-white">{formatClockTime(now)}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
