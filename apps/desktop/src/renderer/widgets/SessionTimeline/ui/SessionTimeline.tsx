import { useId } from "react";
import type { Session } from "@/entities/Session";
import { TooltipProvider } from "@/shared/ui";
import { toPercent, type TimelineRange } from "../model/timeline";
import { useSessionTimeline } from "../model/useSessionTimeline";
import { SessionBar } from "./SessionBar";
import * as Timeline from "./SessionTimelineParts";

export interface SessionTimelineProps {
  /** Controlled period; omit to manage it internally. */
  range?: TimelineRange;
  onRangeChange?: (range: TimelineRange) => void;
  onSessionClick?: (session: Session) => void;
  showRangeControls?: boolean;
  showNavigation?: boolean;
  className?: string;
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
  const timeline = useSessionTimeline({ range: controlledRange, onRangeChange });

  return (
    <Timeline.Root titleId={titleId} busy={timeline.isLoading} className={className}>
      <Timeline.Header
        titleId={titleId}
        title={timeline.isDayRange ? "Today's timeline" : "Session timeline"}
      >
        {showNavigation && !timeline.isDayRange && (
          <Timeline.NavigationControls
            start={timeline.start}
            end={timeline.end}
            endIsDayEnd={timeline.endIsDayEnd}
            canGoBack={timeline.canGoBack}
            canGoForward={timeline.canGoForward}
            isOffsetApplied={timeline.isOffsetApplied}
            onShift={timeline.shift}
            onReset={timeline.resetOffset}
          />
        )}
        {showRangeControls && (
          <Timeline.RangeSwitcher range={timeline.range} onChange={timeline.changeRange} />
        )}
      </Timeline.Header>

      <Timeline.Viewport>
        <Timeline.Track rows={timeline.rows}>
          <Timeline.TickMarks
            ticks={timeline.ticks}
            labelStep={timeline.labelStep}
            start={timeline.start}
            end={timeline.end}
            endIsDayEnd={timeline.endIsDayEnd}
          />

          <TooltipProvider>
            {timeline.items.map((item) => (
              <SessionBar
                key={item.session.id}
                item={item}
                now={timeline.now}
                onSessionClick={onSessionClick}
              />
            ))}
          </TooltipProvider>

          {timeline.items.length === 0 && (
            <Timeline.EmptyState isLoading={timeline.isLoading} error={timeline.error} />
          )}

          {timeline.now >= timeline.start && timeline.now <= timeline.end && (
            <Timeline.NowMarker
              position={toPercent(timeline.now, timeline.start, timeline.end)}
              time={timeline.now}
            />
          )}
        </Timeline.Track>
      </Timeline.Viewport>
    </Timeline.Root>
  );
}
