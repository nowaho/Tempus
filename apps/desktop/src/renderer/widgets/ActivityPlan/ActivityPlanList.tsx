import {ActivityProgressBar, type ActivityProgressBarProps } from "@ren/entities/Activity/ui";

interface ActivityPlanListProps {
  ListItems: ActivityProgressBarProps[]
}


export function ActivityPlanList({ListItems}: ActivityPlanListProps) {
  return (
    <ul>
      {ListItems.map((item) => (
        <li>
          <ActivityProgressBar key={item.label} {...item}/>
        </li>
      ))}
    </ul>
  )
}