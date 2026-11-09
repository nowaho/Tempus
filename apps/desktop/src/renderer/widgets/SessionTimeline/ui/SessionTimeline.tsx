import { useId } from "react";
import type { TimelineOptions } from "../model/useSessionTimeline";
import * as Timeline from "./SessionTimelineParts";

export interface SessionTimelineProps extends TimelineOptions {
  showRangeControls?: boolean;
  showNavigation?: boolean;
  className?: string;
}

/** Ready-to-use layout; use the exported Timeline parts for custom composition. */
export function SessionTimeline({ showRangeControls = true, showNavigation = true, ...props }: SessionTimelineProps) {
  const titleId = useId();

  return (
    <Timeline.Root {...props} aria-labelledby={titleId}>
      <Timeline.Header>
        <Timeline.Title id={titleId} />
        {showNavigation && <Timeline.Navigation />}
        {showRangeControls && <Timeline.RangeControls />}
      </Timeline.Header>
      <Timeline.Track>
        <Timeline.Grid />
        <Timeline.Sessions />
        <Timeline.Empty />
        <Timeline.NowMarker />
      </Timeline.Track>
    </Timeline.Root>
  );
}
