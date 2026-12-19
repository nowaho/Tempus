import { ActivityDistribution } from "@/features/statistic/activityDistribution";
import { ActivityStatistic } from "@/features/statistic/activityStatistic";
import {
  useActivityPeriodStatistic,
  type ActivityPeriodRange,
} from "../model";

export function ActivityPeriodStatistic({
  range,
  className = "",
}: {
  range: ActivityPeriodRange;
  className?: string;
}) {
  const {
    items,
    activitiesAndTime,
    totalTimeActivity,
    isLoading,
    error,
  } = useActivityPeriodStatistic(range);

  return (
    <section
      className={`flex w-full min-w-0 flex-row items-stretch rounded-2xl border border-border bg-surface p-5 sm:p-[30px] ${className}`}
      aria-label="Activity statistics for the selected period"
    >
      {error ? (
        <p className="flex min-h-[370px] flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
          Could not load activity statistics.
        </p>
      ) : isLoading ? (
        <p className="flex min-h-[370px] flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
          Loading activity statistics...
        </p>
      ) : (
        <div className="flex w-full min-w-0 flex-row items-stretch gap-6">

          <div className="flex shrink-0 items-stretch border-r border-border pr-6">
            <ActivityDistribution   
              activitiesAndTime={activitiesAndTime}
              totalTimeActivity={totalTimeActivity}
              className="h-[370px] max-h-[370px] w-[370px] max-w-[370px] rounded-none border-0 p-0"
            />
          </div>
          <ActivityStatistic
            items={items}
            className="h-[370px] max-h-[370px] w-full min-w-0 max-w-none flex-1 shrink rounded-none border-0 pl-10"
          />
        </div>
      )}
    </section>
  );
}
