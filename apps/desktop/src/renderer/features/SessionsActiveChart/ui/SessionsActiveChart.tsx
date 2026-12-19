import { useMemo } from "react";
import { twMerge } from "tailwind-merge";
import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  type ChartOptions,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { formatMinutes } from "@/shared/lib/utils/formatMinutes";
import { useSessionsActiveChart } from "../model";
import type { SessionsActiveChartProps } from "../model";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
);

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

const Y_STEP_CANDIDATES = [1, 2, 4, 6, 12, 24, 60, 120];

/** Picks an hour step that gives roughly 4–5 y-axis intervals. */
function getYStepHours(maxHours: number): number {
  const desired = maxHours / 4;
  return (
    Y_STEP_CANDIDATES.find((step) => step >= desired) ??
    Y_STEP_CANDIDATES[Y_STEP_CANDIDATES.length - 1]
  );
}

export function SessionsActiveChart({
  range,
  className = "",
}: SessionsActiveChartProps) {
  const { items, totalPauseMinutes, isLoading, error } =
    useSessionsActiveChart(range);

  const { yStep, yMax } = useMemo(() => {
    const maxHours = items.reduce(
      (max, item) => Math.max(max, item.hours),
      0,
    );
    const step = getYStepHours(maxHours);
    return {
      yStep: step,
      yMax: Math.max(step, Math.ceil(maxHours / step) * step),
    };
  }, [items]);

  const data = useMemo(
    () => ({
      labels: items.map((item) => item.label),
      datasets: [
        {
          data: items.map((item) => item.hours),
          borderColor: CHART_THEME.line,
          backgroundColor: CHART_THEME.line,
          borderWidth: 2.5,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 4,
          pointHoverBackgroundColor: CHART_THEME.line,
          pointHoverBorderColor: CHART_THEME.line,
          fill: false,
        },
      ],
    }),
    [items],
  );

  const options = useMemo<ChartOptions<"line">>(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 200 },
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: CHART_THEME.tooltipBg,
          titleColor: CHART_THEME.tooltipTitle,
          bodyColor: CHART_THEME.tooltipTitle,
          displayColors: false,
          callbacks: {
            title: (contexts) =>
              items[contexts[0]?.dataIndex ?? 0]?.label ?? "",
            label: (context) => {
              const item = items[context.dataIndex];
              if (!item) return "";
              const lines = [
                `Active: ${formatMinutes(Math.round(item.hours * 60))}`,
              ];
              if (item.pauseMinutes > 0) {
                lines.push(`Paused: ${formatMinutes(item.pauseMinutes)}`);
              }
              return lines;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          border: { display: false },
          ticks: {
            color: CHART_THEME.tick,
            font: { size: 12 },
            maxRotation: 0,
            autoSkip: true,
          },
        },
        y: {
          min: 0,
          max: yMax,
          grid: { color: CHART_THEME.grid },
          border: { display: false },
          ticks: {
            stepSize: yStep,
            color: CHART_THEME.tick,
            font: { size: 12 },
            callback: (value) => `${value}h`,
          },
        },
      },
    }),
    [items, yStep, yMax],
  );

  const hasData = items.some(
    (item) => item.hours > 0 || item.pauseMinutes > 0,
  );

  return (
    <section
      className={twMerge(
        "flex h-[300px] w-full min-w-0 flex-col rounded-[24px] border border-border bg-surface p-5 sm:p-6",
        className,
      )}
      aria-label="Session activity by week"
    >
      {error ? (
        <p className="flex min-h-0 flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
          Could not load session activity.
        </p>
      ) : isLoading ? (
        <p className="flex min-h-0 flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
          Loading session activity...
        </p>
      ) : (
        <>
          <div className="mb-2 flex items-center justify-between gap-4">
            <p className="text-sm text-[var(--foreground-secondary)]">
              Session activity
            </p>
            <p className="text-sm text-[var(--foreground-secondary)]">
              Paused: {formatMinutes(totalPauseMinutes)}
            </p>
          </div>
          {hasData ? (
            <div className="relative min-h-0 flex-1">
              <Line data={data} options={options} />
            </div>
          ) : (
            <p className="flex min-h-0 flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
              No session activity yet.
            </p>
          )}
        </>
      )}
    </section>
  );
}
