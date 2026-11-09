import { SessionTable } from "@ren/entities/Session";
import { SessionOptions } from "@ren/features/SessionOptions";
import { StatisticsPreview } from "./ui/StatisticsPreview";
import { createTimelinePreviewSessions, sessionTablePreviewSessions } from "./model/previewSessions";
import { DailyProgress, WeeklyChartJs } from "@ren/entities/statistic/ui";
import { useState } from "react";
import { SessionTimeline, timelineRanges, type TimelineRange } from "@ren/widgets/SessionTimeline";
import { Button } from "@ren/shared/ui/shadcn/button";

function StatisticsPage() {
  const [timelineRange, setTimelineRange] = useState<TimelineRange>("day");
  const [timelineSessions] = useState(createTimelinePreviewSessions);

  return (
    <main
      className="flex w-full min-w-0 max-w-[1200px] flex-col gap-6 text-foreground"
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
      <div className="grid items-start gap-6 xl:grid-cols-2">
        <StatisticsPreview
          title="DailyProgress (FocusGoal.tsx)"
          usage="Previously unused outside this preview."
        >
          <DailyProgress focusedMinutes={145} goalMinutes={240} />
        </StatisticsPreview>
        <StatisticsPreview
          title="WeeklyChartJs"
          usage="Used in WeeklyResult on Overview."
        >
          <WeeklyChartJs />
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
