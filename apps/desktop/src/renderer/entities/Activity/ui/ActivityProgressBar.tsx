import { ProgressBar, type ProgressBarProps } from "@/shared/ui";
import { formatMinutes } from "@/shared/lib/utils/formatMinutes";

export type ActivityProgressBarProps = ProgressBarProps & {
  variant?: "default" | "inline";
};

export function ActivityProgressBar({
  value,
  max,
  label,
  color,
  variant = "default",
}: ActivityProgressBarProps) {
  const hasPlan = max > 0;
  const percent = hasPlan ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  const percentText = hasPlan ? `${Number(percent.toFixed(1))}%` : "—";
  const timeText = hasPlan
    ? `(${formatMinutes(value)} / ${formatMinutes(max)})`
    : `(${formatMinutes(value)})`;

  if (variant === "inline") {
    return (
      <div className="flex min-w-0 items-center gap-5">
        <p
          className="w-[7rem] shrink-0 truncate text-[15px] leading-none"
          title={label}
        >
          {label}
        </p>
        <ProgressBar
          value={value}
          max={max}
          color={color}
          label={label}
          className="min-w-0 flex-1"
        />
        <p className="w-[3.25rem] shrink-0 text-[18px] font-bold leading-none tabular-nums">
          {percentText}
        </p>
        <p className="w-[10rem] shrink-0 whitespace-nowrap text-[14px] leading-none text-[var(--custom-gray-400)] tabular-nums">
          {timeText}
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-row items-center justify-between gap-3 sm:gap-[30px]">
      <div className="flex min-w-0 w-full flex-col gap-2">
        <p className="truncate">
          {label}{" "}
          <span className="text-[var(--custom-gray-400)]"> {timeText}</span>
        </p>
        <ProgressBar value={value} max={max} color={color} label={label} />
      </div>
      <p className="shrink-0 font-bold text-[18px] sm:text-[20px]">
        {" "}
        {percentText}
      </p>
    </div>
  );
}
