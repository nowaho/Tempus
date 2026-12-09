import {ActivityPlanLayer, ActivityPlanList, ActivityPlanTitle} from './ui'
import { useActivities } from "@/entities/Activity";

export function ActivityPlan({ className, actionClassName }: { className?: string; actionClassName?: string }) {
  const { data } = useActivities(0);

  return (
    <ActivityPlanLayer className={className}>
      <ActivityPlanTitle text="Activity Stats"/>
      <ActivityPlanList ListItems={data?.items ?? []} actionClassName={actionClassName}/>
    </ActivityPlanLayer>
  )
}
