import {ActivityPlanList} from './ActivityPlanList'

const MenuListData =  [
  {
    label: "Activity",
    value: 50,
    max: 100
  },
  {
    label: "Activity",
    value: 50,
    max: 100
  }
]

export function ActivityPlan() {
  return (
    <div>
      <h1>Activity Plan</h1>
      <ActivityPlanList ListItems={MenuListData}/>
    </div>
  )
}