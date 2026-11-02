import {ActivityPlanLayer, ActivityPlanList, ActivityPlanTitle} from './ui'
import { mockActivities } from "@ren/entities/Activity/api";

export function ActivityPlan() {
  return (
    <ActivityPlanLayer>
      <ActivityPlanTitle text="Activity Stats"/>
      <ActivityPlanList ListItems={mockActivities}/>
    </ActivityPlanLayer>
  )
}