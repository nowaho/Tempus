 import {ActivityPlan} from "@ren/widgets/ActivityPlan";
 import { WeeklyResult } from "@ren/widgets/WeeklyResult";
 import { StatsHeader } from "@ren/widgets/StatsHeader";
 import { RecentSession } from "@ren/widgets/RecentSession";
 import { FocusWidget } from "@ren/widgets/FocusTimerWidget";

function OverviewPage() {
  return (
    <main className="flex flex-col max-w-[1200px] h-fit">
      <StatsHeader />
      <div className="grid grid-cols-2 w-full min-w-[1200px]">
        <FocusWidget/>
        <RecentSession/>
      </div>
      <div className=" flex flex-row w-full min-w-[1200px]">
        <ActivityPlan/>
        <WeeklyResult/>
      </div>
    </main>
  )
}

export const Component = OverviewPage