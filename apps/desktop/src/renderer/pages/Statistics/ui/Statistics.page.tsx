import { useActivities } from "@/entities/Activity";
import { SessionTable } from "@/entities/Session";
import { SessionOptions } from "@/features/SessionOptions";
import { StatisticsPreview } from "./StatisticsPreview";
import { createTimelinePreviewSessions, sessionTablePreviewSessions } from "../model/previewSessions";
import { WeeklyChart } from "@/features/weeklyStatistic";
import { useState } from "react";
import { ActivityStatistic } from "@/widgets/ActivityStatistic";
import { SessionTimeline, timelineRanges, type TimelineRange } from "@/widgets/SessionTimeline";
import { Button } from "@/shared/ui";

const WEEKLY_CHART_PREVIEW_LABELS = ["M", "T", "W", "T", "F", "S", "S"];
const WEEKLY_CHART_PREVIEW_HOURS = [2, 5.8, 3.1, 1.9, 3.9, 3.1, 4.9];

function StatisticsPage() {
  const [timelineRange, setTimelineRange] = useState<TimelineRange>("day");
  const [timelineSessions] = useState(createTimelinePreviewSessions);
  const { data: activities } = useActivities();

  return (
    <main
      className="flex w-full min-w-0 flex-col gap-6 text-foreground"
      aria-labelledby="statistics-title"
    >
      <header>
        <h1 id="statistics-title" className="boardsTitle">
          Statistics
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Component previews with sample data. Review these before choosing what
          to keep.
        </p>
      </header>
      <div className="flex min-w-0 flex-col gap-3">
        <div role="group" aria-label="Timeline period" className="flex flex-wrap gap-2">
          {timelineRanges.map((option) => (
            <Button
              key={option.value}
              variant={timelineRange === option.value ? "default" : "outline"}
              aria-pressed={timelineRange === option.value}
              onClick={() => setTimelineRange(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
        <SessionTimeline
          sessions={timelineSessions}
          range={timelineRange}
          onRangeChange={setTimelineRange}
          showRangeControls={false}
        />
      </div>
      <ActivityStatistic items={activities?.items ?? []} />
      <div className="grid items-start gap-6 xl:grid-cols-2">
        <StatisticsPreview
          title="WeeklyChart"
          usage="Used in WeeklyResult on Overview."
        >
          <WeeklyChart
            labels={WEEKLY_CHART_PREVIEW_LABELS}
            hours={WEEKLY_CHART_PREVIEW_HOURS}
          />
        </StatisticsPreview>
        <StatisticsPreview
          title="SessionTable"
          usage="Used in RecentSession on Overview and Sessions."
        >
          <SessionTable
            renderActions={(session, summary) => (
              <SessionOptions session={session} summary={summary} />
            )}
            sessions={sessionTablePreviewSessions}
          />
        </StatisticsPreview>
      </div>
    </main>
  );
}

export const Component = StatisticsPage;
