import { formatMinutes } from "@/shared/lib/utils/formatMinutes";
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

export function WeeklyStatistic({ className }: { className?: string }) {
  const { labels, hours, averageHours, bestDay, isLoading, error } =
    useWeeklyStatistic();

  const averageTime = formatMinutes(Math.round(averageHours * 60));
  const bestDayDate = bestDay
    ? bestDayFormatter.format(bestDay.timestamp)
    : "No activity yet";
  const bestDayHours = bestDay
    ? formatMinutes(Math.round(bestDay.hours * 60))
    : "";

  return (
    <WeeklyStatisticLayer className={className}>
      <WeeklyStatisticTitle text="Weekly statistic" />
      {error ? (
        <p className="flex h-[221px] items-center justify-center text-sm text-muted-foreground">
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
