import {ActivityPlanLayer, ActivityPlanList, ActivityPlanTitle} from './ui'
import { mockActivities } from "@ren/entities/Activity/api";

export function ActivityPlan({ className, actionClassName }: { className?: string; actionClassName?: string }) {
  return (
    <ActivityPlanLayer className={className}>
      <ActivityPlanTitle text="Activity Stats"/>
      <ActivityPlanList ListItems={mockActivities} actionClassName={actionClassName}/>
    </ActivityPlanLayer>
  )
}
