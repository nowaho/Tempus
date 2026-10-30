
type DailyProgressProps = {
  focusedMinutes: number;
  goalMinutes?: number;
};

export function DailyProgress({
                                focusedMinutes,
                                goalMinutes = 240,
                              }: DailyProgressProps) {
  const progress = goalMinutes > 0
    ? Math.min(
      100,
      Math.round((focusedMinutes / goalMinutes) * 100)
    )
    : 0;

  const remaining = Math.max(
    0,
    goalMinutes - focusedMinutes
  );

  const formatTime = (minutes: number) =>
    `${Math.floor(minutes / 60)}h ${minutes % 60}m`;

  return (
    <div className="rounded-2xl bg-[#1d251f] p-5 text-white">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold">
          Daily focus goal
        </h3>

        <span className="text-sm text-green-400">
          {progress}%
        </span>
      </div>

      <div className="mb-4 flex items-baseline gap-2">
        <span className="text-2xl font-bold">
          {formatTime(focusedMinutes)}
        </span>

        <span className="text-sm text-gray-400">
          / {formatTime(goalMinutes)} goal
        </span>
      </div>

      <div className="h-3 overflow-hidden rounded-full bg-[#303b32]">
        <div
          className="h-full rounded-full bg-green-400 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-3 text-xs text-gray-400">
        {remaining === 0
          ? "Daily goal completed!"
          : `${formatTime(remaining)} remaining`}
      </p>
    </div>
  );
}
