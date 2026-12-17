import { useState } from "react";
import { formatMinutes } from "@/shared/lib/utils/formatMinutes";
import { TwoSidePicker } from "@/shared/ui";
import { useWeeklyStatistic } from "../model";
import { BestActive, WeeklyAverage, WeeklyStatisticTitle } from "./TextComponent";
import { WeeklyChart } from "./WeeklyChart";
import {
  WeeklyStatisticLayer,
  WeeklyStatisticStatsLayer,
} from "./WeeklyStatisticLayers";

const bestDayFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "long",
});

const weekStartFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
});
const otherYearWeekStartFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export function WeeklyStatistic({ className }: { className?: string }) {
  const [pageIndex, setPageIndex] = useState(0);
  const {
    labels,
    hours,
    averageHours,
    bestDay,
    weekStart,
    isLoading,
    error,
  } = useWeeklyStatistic(pageIndex);

  const averageTime = formatMinutes(Math.round(averageHours * 60));
  const bestDayDate = bestDay
    ? bestDayFormatter.format(bestDay.timestamp)
    : "No activity yet";
  const bestDayHours = bestDay
    ? formatMinutes(Math.round(bestDay.hours * 60))
    : "";
  const isCurrentWeek = pageIndex === 0;
  const isCurrentYear =
    new Date(weekStart).getFullYear() === new Date().getFullYear();

  return (
    <WeeklyStatisticLayer className={className}>
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
        <WeeklyStatisticTitle text="Weekly statistic" />
        <TwoSidePicker
          value={(isCurrentYear
            ? weekStartFormatter
            : otherYearWeekStartFormatter
          ).format(weekStart)}
          onPrev={() => setPageIndex((index) => index + 1)}
          onNext={() => setPageIndex((index) => Math.max(0, index - 1))}
          nextDisabled={isCurrentWeek}
          prevAriaLabel="Previous week"
          nextAriaLabel="Next week"
        />
      </div>
      {error ? (
        <p className="flex min-h-[205px] flex-1 items-center justify-center text-sm text-muted-foreground">
          Could not load weekly statistics.
        </p>
      ) : (
        <WeeklyChart labels={labels} hours={hours} />
      )}
      <WeeklyStatisticStatsLayer>
        <WeeklyAverage time={isLoading ? "—" : averageTime} />
        <BestActive date={isLoading ? "—" : bestDayDate} hours={bestDayHours} />
      </WeeklyStatisticStatsLayer>
    </WeeklyStatisticLayer>
  );
}
