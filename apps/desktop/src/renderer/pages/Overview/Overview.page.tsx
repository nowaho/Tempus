 import {ActivityPlan} from "@ren/widgets/ActivityPlan";
 import { WeeklyResult } from "@ren/widgets/WeeklyResult";
 import { StatsHeader } from "./ui/StatsHeader";
 import { RecentSession } from "@ren/widgets/RecentSession";
 import { FocusWidget } from "@ren/widgets/FocusTimerWidget";

function OverviewPage() {
  return (
    <main className="flex w-full min-w-[1200px] flex-col h-fit">
      <StatsHeader />
      <div className="grid grid-cols-2 w-full min-w-[1200px]">
        <FocusWidget className="c-border-t" />
        <RecentSession className="c-border-t c-border-l" />
      </div>
      <div className=" flex flex-row w-full min-w-[1200px]">
        <ActivityPlan className="c-border-t c-border-r" actionClassName="c-border-b" />
        <WeeklyResult className="c-border-t" />
      </div>
    </main>
  )
}

export const Component = OverviewPage
