import { useMemo } from "react";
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
  line: cssVar("--chart-line", "#fafafa"),
  grid: cssVar("--chart-grid", "#262626"),
  tick: cssVar("--chart-tick", "#737373"),
  tooltipBg: cssVar("--chart-tooltip-bg", "#262626"),
  tooltipTitle: cssVar("--chart-tooltip-title", "#e5e5e5"),
};

export interface WeeklyChartProps {
  labels: string[];
  hours: number[];
  barColor?: string;
}

export function WeeklyChart({ labels, hours, barColor }: WeeklyChartProps) {
  const bar = barColor ?? CHART_THEME.line;

  const data = useMemo(
    () => ({
      labels,
      datasets: [
        {
          data: hours,
          backgroundColor: bar,
          hoverBackgroundColor: bar,
          borderRadius: 4,
          borderSkipped: false,
          barPercentage: 0.65,
          categoryPercentage: 0.9,
          maxBarThickness: 44,
        },
      ],
    }),
    [labels, hours, bar],
  );

  const options = useMemo<ChartOptions<"bar">>(
    () => ({
      responsive: false,
      maintainAspectRatio: true,
      animation: { duration: 200 },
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
      <div className="relative h-[220px] w-full overflow-hidden">
        <Bar data={data} options={options} width={500} height={220} />
      </div>
    </div>
  );
}
