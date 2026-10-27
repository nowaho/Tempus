import { useMemo, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  type ChartOptions
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

export interface WeeklyChartProps {
  labels?: string[];
  hours?: number[];
  barColor?: string;
  barHoverColor?: string;
}

const LABELS = ["M", "T", "W", "T", "F", "S", "S"];
const HOURS = [2, 5.8, 3.1, 1.9, 3.9, 3.1, 3.9];

const BAR = "rgba(217, 217, 217, 1)";
const BAR_HOVER = "rgba(217, 217, 217, 0.5)";

export function WeeklyChartJs({labels = LABELS, hours =HOURS, barColor =BAR, barHoverColor =BAR_HOVER}: WeeklyChartProps) {
  const [active, setActive] = useState<number | null>(null);

  const data = useMemo(
    () => ({
      labels: labels,
      datasets: [
        {
          data: hours,
          backgroundColor: hours.map((_, i) => (i === active ? barColor  : barHoverColor)),
          borderRadius: 2,
          maxBarThickness: 50,
        },
      ],
    }),
    [active]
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
            label: (ctx) => `${ctx.parsed.y}h`,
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
            callback: (v) => `${v}h`,
          },
        },
      },
    }),
    []
  );

  return (
    <div className="w-full max-w-[700px] rounded-xl p-4">
      <div className="h-[205px]">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}