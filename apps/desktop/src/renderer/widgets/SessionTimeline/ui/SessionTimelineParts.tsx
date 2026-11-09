import type { ComponentProps } from "react";
import { cn } from "@ren/shared/lib/utils";
import { TooltipProvider } from "@ren/shared/ui/shadcn/tooltip";
import { formatClockTime } from "@ren/shared/utils/formatDate";
import { timelineRanges } from "../model/ranges";
import { TimelineContext, useTimelineContext } from "../model/TimelineContext";
import { useSessionTimeline } from "../model/useSessionTimeline";
import type { TimelineOptions } from "../model/useSessionTimeline";
import { TimelineSession } from "./TimelineSession";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@ren/shared/ui/shadcn/button";

export type TimelineRootProps = TimelineOptions & Omit<ComponentProps<"section">, keyof TimelineOptions>;

export function Root({ sessions, initialRange, range, onRangeChange, offset, initialOffset, onOffsetChange, onSessionClick, className, children, ...props }: TimelineRootProps) {
  const timeline = useSessionTimeline({ sessions, initialRange, range, onRangeChange, offset, initialOffset, onOffsetChange, onSessionClick });

  return (
    <TimelineContext.Provider value={timeline}>
      <section aria-label="Session timeline" className={cn("min-w-0 rounded-2xl border border-border bg-background p-5", className)} {...props}>
        {children}
      </section>
    </TimelineContext.Provider>
  );
}

export function Header({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mb-5 flex flex-wrap items-center justify-between gap-3", className)} {...props} />;
}

export function Title({ className, children, ...props }: ComponentProps<"h2">) {
  const { range } = useTimelineContext();
  return <h2 className={cn("text-lg font-semibold", className)} {...props}>{children ?? (range === "day" ? "Today's timeline" : "Session timeline")}</h2>;
}

export function RangeControls({ className, ...props }: ComponentProps<"div">) {
  const { range, onRangeChange } = useTimelineContext();
  return (
    <div role="group" aria-label="Timeline period" className={cn("flex gap-1 rounded-lg bg-muted p-1", className)} {...props}>
      {timelineRanges.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={range === option.value}
          onClick={() => onRangeChange(option.value)}
          className={cn("rounded-md px-3 py-1.5 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", range === option.value ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Navigation({ className, ...props }: ComponentProps<"div">) {
  const { range, offset, start, end, now, canGoBack, canGoForward, previousOffset, nextOffset, onOffsetChange } = useTimelineContext();
  if (range === "day") return null;
  const dayEnd = new Date(now);
  dayEnd.setHours(24, 0, 0, 0);
  const endLabel = end === dayEnd.getTime() ? "24:00" : formatClockTime(end);

  return (
    <div role="group" aria-label="Navigate within today" className={cn("flex flex-wrap items-center gap-2", className)} {...props}>
      <Button variant="outline" size="icon" aria-label="Back one hour" disabled={!canGoBack} onClick={() => onOffsetChange(previousOffset)}>
        <ChevronLeft className="size-4" />
      </Button>
      <span aria-live="polite" className="min-w-24 text-center text-xs tabular-nums">{formatClockTime(start)} – {endLabel}</span>
      <Button variant="outline" size="icon" aria-label="Forward one hour" disabled={!canGoForward} onClick={() => onOffsetChange(nextOffset)}>
        <ChevronRight className="size-4" />
      </Button>
      <Button variant="ghost" disabled={offset === null} onClick={() => onOffsetChange(null)}>Now</Button>
    </div>
  );
}

/** Positions grid lines, session bars and the current-time marker in one coordinate space. */
export function Track({ className, children, ...props }: ComponentProps<"div">) {
  const { height } = useTimelineContext();
  return (
    <div className={cn("overflow-x-auto", className)} {...props}>
      <div className="min-w-[560px] px-3 pb-6 pt-7">
        <div className="relative" style={{ height }}>{children}</div>
      </div>
    </div>
  );
}

export function Grid() {
  const { start, end, ticks, range } = useTimelineContext();
  const endsAtMidnight = new Date(end).getHours() === 0 && new Date(end).getMinutes() === 0;
  const labelStep = range === "8h" ? 1 : range === "16h" ? 2 : 3;
  return ticks.map((tick, index) => {
    const isFirst = index === 0;
    const isLast = index === ticks.length - 1;
    const showLabel = isFirst || isLast || index % labelStep === 0;
    return (
      <div key={tick} className="pointer-events-none absolute inset-y-0 border-l border-muted-foreground/30" style={{ left: `${((tick - start) / (end - start)) * 100}%` }}>
        {showLabel && (
          <span className={cn("absolute top-full mt-2 whitespace-nowrap text-[10px] text-muted-foreground", isFirst ? "left-0" : isLast ? "right-0" : "-translate-x-1/2")}>
            {endsAtMidnight && tick === end ? "24:00" : formatClockTime(tick)}
          </span>
        )}
      </div>
    );
  });
}

export function Sessions() {
  const { items, now, onSessionClick } = useTimelineContext();
  return (
    <TooltipProvider>
      {items.map((item) => <TimelineSession key={item.session.id} item={item} now={now} onSessionClick={onSessionClick} />)}
    </TooltipProvider>
  );
}

export function Empty({ className, children = "No sessions in this period", ...props }: ComponentProps<"p">) {
  const { items } = useTimelineContext();
  if (items.length > 0) return null;
  return <p className={cn("absolute inset-0 flex items-center justify-center text-sm text-muted-foreground", className)} {...props}>{children}</p>;
}

export function NowMarker() {
  const { start, end, now } = useTimelineContext();
  if (now < start || now > end) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 z-20 border-l border-red-500" style={{ left: `${((now - start) / (end - start)) * 100}%` }}>
      <span className="absolute right-0 -top-6 rounded bg-red-500 px-1 py-0.5 text-[10px] font-semibold text-white">{formatClockTime(now)}</span>
    </div>
  );
}
