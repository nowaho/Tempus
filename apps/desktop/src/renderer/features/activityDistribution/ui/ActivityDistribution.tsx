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

const FALLBACK_COLORS = [
  "#22C55E",
  "#D4D400",
  "#F472B6",
  "#0EA5E9",
  "#A78BFA",
  "#FDBA74",
];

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
        .map((item, index) => ({
          ...item,
          color: item.color ?? FALLBACK_COLORS[index % FALLBACK_COLORS.length],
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
          borderRadius: 6,
          spacing: 4,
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
      cutout: "68%",
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#282828",
          titleColor: "#FAFAFA",
          bodyColor: "#A3A3A3",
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
        <div className="relative aspect-square h-full max-h-[350px] w-full max-w-[350px]">
          <Doughnut data={chartData} options={chartOptions} />
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-[36px] font-bold leading-none tracking-tight">
              {totalHoursFormatter.format(Math.round(totalTime / 60))}
            </p>
            <p className="mt-1 text-[15px] text-[var(--custom-gray-400)]">
              {centerLabel}
            </p>
          </div>
        </div>
      ) : (
        <p className="text-sm text-[var(--custom-gray-400)]">
          No activity data yet.
        </p>
      )}
    </section>
  );
}
