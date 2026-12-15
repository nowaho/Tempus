import {ActivityProgressBar } from "@/entities/Activity";
import type { Activity } from "@/entities/Activity";
import { Link } from "react-router-dom";

interface ActivityPlanListProps {
  ListItems: Activity[]
  actionClassName?: string
}

export function ActivityPlanList({ListItems, actionClassName = ""}: ActivityPlanListProps) {
  const displayedItems = ListItems.slice(0, 4);

  if (displayedItems.length === 0) {
    return (
      <p className="flex min-h-[120px] flex-1 items-center justify-center text-sm text-[var(--custom-gray-400)]">
        No activity data yet.
      </p>
    );
  }
  
  return (
    <>
      <ul className="flex min-w-0 flex-1 flex-col justify-center gap-4 sm:gap-[20px]">
        {displayedItems.map((item, index) => (
          <li key={index} className="min-w-0">
            <ActivityProgressBar max={item.plannedMinutes || 0} value={item.totalMinutes || 0} label={item.name} color={item.color} />
          </li>
        ))}
      </ul>
      {ListItems.length > 4 && (
        <Link to="/activities" className={`flex shrink-0 justify-center px-[20px] py-[10px] text-sm text-[var(--custom-gray-400)] ${actionClassName}`}>
          Show more
        </Link>
      )}
    </>
  )
}
