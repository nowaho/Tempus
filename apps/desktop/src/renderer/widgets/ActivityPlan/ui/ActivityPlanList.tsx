import { ActivityProgressBar } from "@/entities/Activity";
import type { Activity } from "@/entities/Activity";
import { formatMinutes } from "@/shared/lib/utils/formatMinutes";
import { getPercent } from "@/shared/lib/utils/percent";
import { Link } from "react-router-dom";

interface ActivityPlanListProps {
  ListItems: Activity[];
  actionClassName?: string;
}

export function ActivityPlanList({
  ListItems,
  actionClassName = "",
}: ActivityPlanListProps) {
  const displayedItems = ListItems.slice(0, 4);

  if (displayedItems.length === 0) {
    return (
      <p className="flex min-h-[120px] flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
        No activity data yet.
      </p>
    );
  }

  return (
    <>
      <ul className="flex min-w-0 flex-1 flex-col justify-start gap-4 sm:gap-[20px]">
        {displayedItems.map((item, index) => {
          const totalMinutes = item.totalMinutes || 0;
          const plannedMinutes = item.plannedMinutes || 0;
          const hasPlan = plannedMinutes > 0;

          return (
            <li key={index} className="min-w-0">
              <ActivityProgressBar
                label={item.name}
                color={item.color}
                percent={
                  hasPlan ? getPercent(totalMinutes, plannedMinutes) : null
                }
                timeText={
                  hasPlan
                    ? `${formatMinutes(totalMinutes)} / ${formatMinutes(plannedMinutes)}`
                    : formatMinutes(totalMinutes)
                }
              />
            </li>
          );
        })}
      </ul>
      {ListItems.length > 4 && (
        <Link
          to="/activities"
          className={`flex shrink-0 justify-center px-[20px] py-[10px] text-sm text-[var(--foreground-secondary)] ${actionClassName}`}
        >
          Show more
        </Link>
      )}
    </>
  );
}
