import {ActivityPlanLayer, ActivityPlanList, ActivityPlanTitle} from './ui'

const MenuListData =  [
  {
    label: "Activity",
    value: 50,
    max: 100
  },
  {
    label: "Programing",
    value: 30,
    max: 100
  },
  {
    label: "Design",
    value: 25,
    max: 100
  },
  {
    label: "Relax",
    value: 100,
    max: 100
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