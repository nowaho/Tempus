import { useMemo, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  type ChartOptions,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { formatMinutes } from "@/shared/lib/utils/formatMinutes";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const cssVar = (name: string, fallback: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() ||
  fallback;

const CHART_THEME = {
  grid: cssVar("--chart-grid", "#262626"),
  tick: cssVar("--chart-tick", "#737373"),
  tooltipBg: cssVar("--chart-tooltip-bg", "#262626"),
  tooltipTitle: cssVar("--chart-tooltip-title", "#e5e5e5"),
  bar: cssVar("--chart-bar", "#d9d9d9"),
  barMuted: cssVar("--chart-bar-muted", "rgba(217, 217, 217, 0.5)"),
};

export interface WeeklyChartProps {
  labels: string[];
  hours: number[];
  barColor?: string;
  barHoverColor?: string;
}

export function WeeklyChart({
  labels,
  hours,
  barColor,
  barHoverColor,
}: WeeklyChartProps) {
  const bar = barColor ?? CHART_THEME.bar;
  const barMuted = barHoverColor ?? CHART_THEME.barMuted;
  const [active, setActive] = useState<number | null>(null);

  const data = useMemo(
    () => ({
      labels,
      datasets: [
        {
          data: hours,
          backgroundColor: hours.map((_, index) =>
            index === active ? bar : barMuted,
          ),
          borderRadius: 2,
          maxBarThickness: 50,
        },
      ],
    }),
    [active, labels, hours, bar, barMuted],
  );

  const options = useMemo<ChartOptions<"bar">>(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 200 },
      onHover: (event, elements) => {
        setActive(elements.length ? elements[0].index : null);
        const target = event.native?.target as HTMLElement | undefined;
        if (target) target.style.cursor = elements.length ? "pointer" : "default";
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: CHART_THEME.tooltipBg,
          titleColor: CHART_THEME.tooltipTitle,
          bodyColor: CHART_THEME.tooltipTitle,
          displayColors: false,
          callbacks: {
            title: () => "",
            label: (ctx) =>
              formatMinutes(Math.round((ctx.parsed.y ?? 0) * 60)),
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: { color: CHART_THEME.tick, font: { size: 12 } },
        },
        y: {
          min: 0,
          grid: { display: true, color: CHART_THEME.grid },
          border: { display: false },
          ticks: {
            stepSize: 2,
            color: CHART_THEME.tick,
            font: { size: 12 },
            callback: (value) => `${value}h`,
          },
        },
      },
    }),
    [],
  );

  return (
      <div className="flex w-full min-w-0 flex-1 flex-col rounded-xl p-1 sm:p-2">
      <div className="relative min-h-[205px] w-full flex-1">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}
