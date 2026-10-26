 import {ActivityPlan} from "@ren/widgets/ActivityPlan";
 import { WeeklyResult } from "@ren/widgets/WeeklyResult";

function OverviewPage() {
  return (
    <main className="flex flex-row w-full">
      <ActivityPlan/>
      <WeeklyResult/>
    </main>
  )
}

export const Component = OverviewPage