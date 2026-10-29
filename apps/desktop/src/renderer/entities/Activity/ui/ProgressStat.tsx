import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  type ChartOptions,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ActivityChart() {
  const activities = [
    { name: "Programming", hours: 5, color: "#6366f1" },
    { name: "Design", hours: 2, color: "#ec4899" },
    { name: "Studying New", hours: 3, color: "#10b981" },
    { name: "Playing", hours: 2, color: "#f59e0b" },
  ];

  const total = activities.reduce(
    (sum, activity) => sum + activity.hours,
    0
  );

  const data = {
    labels: activities.map((a) => a.name),
    datasets: [
      {
        data: activities.map((a) => a.hours),
        backgroundColor: activities.map((a) => a.color),
        borderWidth: 0,
        borderRadius: 6,
        spacing: 3,
        hoverOffset: 8,
      },
    ],
  };

  const options: ChartOptions<"doughnut"> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "78%",
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.label}: ${ctx.parsed}h`,
        },
      },
    },
  };

  return (
    <div className="w-full max-w-sm rounded-2xl border border-gray-800 bg-gray-950 p-6 text-white">
      <h2 className="text-lg font-semibold">
        Activity Overview
      </h2>
      <p className="mt-1 text-sm text-gray-400">
        Last 24 hours
      </p>

      <div className="relative mx-auto mt-6 h-60 w-60">
        <Doughnut data={data} options={options} />

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold">{total}h</span>
          <span className="text-xs text-gray-400">
            Total activity
          </span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4">
        {activities.map((activity) => (
          <div key={activity.name} className="flex items-center gap-3">
            <span
              className="h-3 w-3 shrink-0 rounded-full"
              style={{ backgroundColor: activity.color }}
            />
            <div>
              <p className="text-xs text-gray-400">
                {activity.name}
              </p>
              <p className="text-sm font-semibold">
                {activity.hours}h
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
