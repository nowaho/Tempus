import { ActivityProgressBar } from "@/entities/Activity";
import { twMerge } from "tailwind-merge";
import type { ActivityStatisticProps } from "../model";

export function ActivityStatistic({
  items,
  className = "",
}: ActivityStatisticProps) {
  const displayedItems = items.slice(0, 8);

  return (
    <div
      className={twMerge(
        "flex h-[370px] max-h-[370px] w-full max-w-[640px] shrink-0 flex-col rounded-2xl border border-border px-5 py-[30px]",
        className,
      )}
    >
      {displayedItems.length === 0 ? (
        <p className="flex min-h-0 flex-1 items-center justify-center text-sm text-[var(--custom-gray-400)]">
          No activity data yet.
        </p>
      ) : (
        <ul className="grid min-h-0 flex-1 content-center gap-5">
          {displayedItems.map((item) => (
            <li key={item.id}>
              <ActivityProgressBar
                variant="inline"
                max={item.plannedMinutes || 0}
                value={item.totalMinutes || 0}
                label={item.name}
                color={item.color}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
