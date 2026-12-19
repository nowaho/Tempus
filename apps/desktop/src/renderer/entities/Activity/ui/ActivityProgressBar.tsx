import { ProgressBar } from "@/shared/ui";

export type ActivityProgressBarProps = {
  variant?: "default" | "inline";
  label: string;
  color?: string;
  /** Progress percentage from 0 to 100; `null` displays no percentage. */
  percent: number | null;
  /** Preformatted time details, e.g. `24h / 83h 20m`. */
  timeText?: string;
};

export function ActivityProgressBar({
  variant = "default",
  label,
  color,
  percent,
  timeText,
}: ActivityProgressBarProps) {
  const percentText =
    percent === null || !Number.isFinite(percent)
      ? "—"
      : `${Number(Math.min(100, Math.max(0, percent)).toFixed(1))}%`;
  const timeLabel = timeText ? `(${timeText})` : "";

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
          percent={percent ?? 0}
          color={color}
          label={label}
          className="min-w-0 flex-1"
        />
        <p className="w-[3.25rem] shrink-0 text-[18px] font-bold leading-none tabular-nums">
          {percentText}
        </p>
        <p className="w-[10rem] shrink-0 whitespace-nowrap text-[14px] leading-none text-[var(--foreground-secondary)] tabular-nums">
          {timeLabel}
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-row items-center justify-between gap-3 sm:gap-[30px]">
      <div className="flex min-w-0 w-full flex-col gap-2">
        <p className="truncate">
          {label}{" "}
          <span className="text-[var(--foreground-secondary)]"> {timeLabel}</span>
        </p>
        <ProgressBar percent={percent ?? 0} color={color} label={label} />
      </div>
      <p className="shrink-0 font-bold text-[18px] sm:text-[20px]">
        {" "}
        {percentText}
      </p>
    </div>
  );
}
