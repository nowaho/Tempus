import {ActivityPlanLayer, ActivityPlanList, ActivityPlanTitle} from './ui'
import type { ProgressBarProps } from "@ren/shared/ui/self";

const MenuListData: ProgressBarProps[] =  [
  {
    label: "Activity",
    value: 50,
    max: 100,
    color: " bg-green-500 "
  },
  {
    label: "Programing",
    value: 30,
    max: 100,
    color: " bg-blue-500 "
  },
  {
    label: "Design",
    value: 25,
    max: 100,
    color: " bg-red-500 "
  },
  {
    label: "Relax",
    value: 100,
    max: 100,
    color: " bg-yellow-300 "
  },
]

export function ActivityPlan() {
  return (
    <ActivityPlanLayer>
      <ActivityPlanTitle text="Activity Stats"/>
      <ActivityPlanList ListItems={MenuListData}/>
    </ActivityPlanLayer>
  )
}