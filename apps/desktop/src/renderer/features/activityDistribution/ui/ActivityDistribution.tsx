import { useMemo } from "react";
import { twMerge } from "tailwind-merge";
import {
  ArcElement,
  Chart as ChartJS,
  type ChartOptions,
  Tooltip,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { formatMinutes } from "@/shared/lib/utils/formatMinutes";
import type { ActivityDistributionProps } from "../model";

ChartJS.register(ArcElement, Tooltip);

const cssVar = (name: string, fallback: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() ||
  fallback;

const NO_ACTIVITY_COLOR = "#737373";

const CHART_THEME = {
  tooltipBg: cssVar("--chart-tooltip-bg", "#262626"),
  tooltipTitle: cssVar("--chart-tooltip-title", "#e5e5e5"),
  tooltipBody: cssVar("--chart-tooltip-body", "#a3a3a3"),
};

const totalHoursFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
});

export function ActivityDistribution({
  activitiesAndTime,
  totalTimeActivity,
  centerLabel = "hours logged",
  className = "",
}: ActivityDistributionProps) {
  const chartItems = useMemo(
    () =>
      activitiesAndTime
        .filter((item) => item.time > 0)
        .sort((a, b) => b.time - a.time)
        .map((item) => ({
          ...item,
          color: item.color ?? NO_ACTIVITY_COLOR,
        })),
    [activitiesAndTime],
  );

  const slicedTime = useMemo(
    () => chartItems.reduce((sum, item) => sum + item.time, 0),
    [chartItems],
  );

  const totalTime = totalTimeActivity ?? slicedTime;

  const chartData = useMemo(
    () => ({
      labels: chartItems.map((item) => item.name),
      datasets: [
        {
          data: chartItems.map((item) => item.time),
          backgroundColor: chartItems.map((item) => item.color),
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }),
    [chartItems],
  );

  const chartOptions = useMemo<ChartOptions<"doughnut">>(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: "72%",
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: CHART_THEME.tooltipBg,
          titleColor: CHART_THEME.tooltipTitle,
          bodyColor: CHART_THEME.tooltipBody,
          displayColors: false,
          callbacks: {
            title: (contexts) =>
              chartItems[contexts[0]?.dataIndex ?? 0]?.name ?? "",
            label: (context) => {
              const item = chartItems[context.dataIndex];
              if (!item || totalTime <= 0) return "";
              const percent = Math.round((item.time / totalTime) * 100);
              return `${percent}% · ${formatMinutes(item.time)}`;
            },
          },
        },
      },
    }),
    [chartItems, totalTime],
  );

  const hasData = chartItems.length > 0;

  return (
    <section
      className={twMerge(
        "flex h-[370px] max-h-[370px] w-[370px] max-w-[370px] shrink-0 items-center justify-center rounded-[24px] border border-border bg-transparent p-5",
        className,
      )}
      aria-label="Activity time distribution"
    >
      {hasData ? (
        <div className="relative aspect-square h-full max-h-[310px] w-full max-w-[310px]">
          <Doughnut data={chartData} options={chartOptions} />
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-[30px] font-bold leading-none tracking-tight">
              {totalHoursFormatter.format(Math.round(totalTime / 60))}
            </p>
            <p className="mt-1 text-[13px] text-[var(--foreground-secondary)]">
              {centerLabel}
            </p>
          </div>
        </div>
      ) : (
        <p className="text-sm text-[var(--foreground-secondary)]">
          No activity data yet.
        </p>
      )}
    </section>
  );
}
