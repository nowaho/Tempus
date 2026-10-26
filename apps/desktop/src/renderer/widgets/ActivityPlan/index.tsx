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
    label: "Programing",
    value: 75,
    max: 100
  },
]

export function ActivityPlan() {
  return (
    <ActivityPlanLayer>
      <ActivityPlanTitle text="Activity Plan"/>
      <ActivityPlanList ListItems={MenuListData}/>
    </ActivityPlanLayer>
  )
}