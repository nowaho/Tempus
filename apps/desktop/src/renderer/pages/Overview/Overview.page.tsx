 import {ActivityPlan} from "@ren/widgets/ActivityPlan";
 import { WeeklyResult } from "@ren/widgets/WeeklyResult";
 import { StatsHeader } from "@ren/widgets/StatsHeader";
 import { RecentSession } from "@ren/widgets/RecentSession";

function OverviewPage() {
  return (
    <main className="flex flex-col w-[1200px]">
      <StatsHeader />
      <RecentSession/>
      <div className="w-full flex flex-row w-[1200px]">
        <ActivityPlan/>
        <WeeklyResult/>
      </div>
    </main>
  )
}

export const Component = OverviewPage