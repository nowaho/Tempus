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

export interface WeeklyChartProps {
  labels: string[];
  hours: number[];
  barColor?: string;
  barHoverColor?: string;
}

const BAR = "rgba(217, 217, 217, 1)";
const BAR_HOVER = "rgba(217, 217, 217, 0.5)";

export function WeeklyChart({
  labels,
  hours,
  barColor = BAR,
  barHoverColor = BAR_HOVER,
}: WeeklyChartProps) {
  const [active, setActive] = useState<number | null>(null);

  const data = useMemo(
    () => ({
      labels,
      datasets: [
        {
          data: hours,
          backgroundColor: hours.map((_, index) =>
            index === active ? barColor : barHoverColor,
          ),
          borderRadius: 2,
          maxBarThickness: 50,
        },
      ],
    }),
    [active, labels, hours, barColor, barHoverColor],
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
          backgroundColor: "#262626",
          titleColor: "#e5e5e5",
          bodyColor: "#e5e5e5",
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
          ticks: { color: "#737373", font: { size: 12 } },
        },
        y: {
          min: 0,
          grid: { display: true, color: "#262626" },
          border: { display: false },
          ticks: {
            stepSize: 2,
            color: "#737373",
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
