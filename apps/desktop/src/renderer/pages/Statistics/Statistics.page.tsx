import { SessionTable } from "@ren/entities/Session";
import { SessionOptions } from "@ren/features/SessionOptions";
import type { ReactNode } from "react";
import { DailyProgress, WeeklyChartJs } from "@ren/entities/statistic/ui";

function Preview({
  title,
  usage,
  children,
}: {
  title: string;
  usage: string;
  children: ReactNode;
}) {
  return (
    <section className="min-w-0 rounded-2xl border border-border p-5">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mb-5 mt-1 text-sm text-muted-foreground">{usage}</p>
      <div className="overflow-x-auto">{children}</div>
    </section>
  );
}

function StatisticsPage() {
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
      <div className="grid items-start gap-6 xl:grid-cols-2">
        <Preview
          title="DailyProgress (FocusGoal.tsx)"
          usage="Previously unused outside this preview."
        >
          <DailyProgress focusedMinutes={145} goalMinutes={240} />
        </Preview>
        <Preview
          title="WeeklyChartJs"
          usage="Used in WeeklyResult on Overview."
        >
          <WeeklyChartJs />
        </Preview>
        <Preview
          title="SessionTable"
          usage="Used in RecentSession on Overview and Sessions."
        >
          <SessionTable
            renderActions={(session, summary) => (
              <SessionOptions session={session} summary={summary} />
            )}
            sessions={[
              {
                id: "preview-session",
                activity: null,
                description: "Example focus session",
                startedAt: new Date("2026-11-06T09:00:00").getTime(),
                pausedAt: null,
                endedAt: new Date("2026-11-06T10:30:00").getTime(),
                pausedDuration: 10 * 60 * 1000,
              },
            ]}
          />
        </Preview>
      </div>
    </main>
  );
}

export const Component = StatisticsPage;
