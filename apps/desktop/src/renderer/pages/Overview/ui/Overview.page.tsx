 import {ActivityPlan} from "@/widgets/ActivityPlan";
 import { WeeklyResult } from "@/widgets/WeeklyResult";
 import { SessionTableWidget } from "@/widgets/SessionTableWidget";
 import { StatsHeader, MiniFocusTimer } from "./index";

function OverviewPage() {
  return (
    <main className="flex w-full min-w-[1200px] flex-col h-fit">
      <StatsHeader />
      <div className="grid grid-cols-2 w-full min-w-[1200px]">
        <MiniFocusTimer className="c-border-t" />
        <SessionTableWidget className="c-border-t c-border-l" variant="short"/>
      </div>
      <div className=" flex flex-row w-full min-w-[1200px]">
        <ActivityPlan className="c-border-t c-border-r" actionClassName="c-border-b" />
        <WeeklyResult className="c-border-t" />
      </div>
    </main>
  )
}

export const Component = OverviewPage
