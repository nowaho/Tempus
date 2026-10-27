 import {ActivityPlan} from "@ren/widgets/ActivityPlan";
 import { WeeklyResult } from "@ren/widgets/WeeklyResult";
 import { StatsHeader } from "@ren/widgets/StatsHeader";

function OverviewPage() {
  return (
    <main className="flex flex-col w-full overflow-hidden">
      <StatsHeader />
      <div className="w-full flex flex-row">
        <ActivityPlan/>
        <WeeklyResult/>
      </div>
    </main>
  )
}

export const Component = OverviewPage