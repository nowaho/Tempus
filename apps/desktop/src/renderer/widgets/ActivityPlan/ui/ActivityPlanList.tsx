import {ActivityProgressBar } from "@ren/entities/Activity/ui";
import type { Activity } from "@ren/entities/Activity";
import { Link } from "react-router-dom";

interface ActivityPlanListProps {
  ListItems: Activity[]
}

export function ActivityPlanList({ListItems}: ActivityPlanListProps) {
  const displayedItems = ListItems.slice(0, 4);
  
  return (
    <>
      <ul className="flex flex-col gap-[20px]">
        {displayedItems.map((item, index) => (
          <li key={index}>
            <ActivityProgressBar max={item.plannedMinutes || 0} value={item.totalMinutes || 0} label={item.name} color={item.color} />
          </li>
        ))}
      </ul>
      {ListItems.length > 4 && (
        <Link to="/activities" className="flex justify-center text-sm text-[var(--custom-gray-400)] c-border-b px-[20px] py-[10px] ">
          Show more
        </Link>
      )}
    </>
  )
}
