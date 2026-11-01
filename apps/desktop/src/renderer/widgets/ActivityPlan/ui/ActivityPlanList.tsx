import {ActivityProgressBar, type ActivityProgressBarProps } from "@ren/entities/Activity/ui";

interface ActivityPlanListProps {
  ListItems: ActivityProgressBarProps[]
}

export function ActivityPlanList({ListItems}: ActivityPlanListProps) {
  return (
    <ul className="flex flex-col gap-[20px]">
      {ListItems.map((item, index) => (
        <li key={index}>
          <ActivityProgressBar max={item.max} value={item.value} label={item.label} color={item.color} />
        </li>
      ))}
    </ul>
  )
}