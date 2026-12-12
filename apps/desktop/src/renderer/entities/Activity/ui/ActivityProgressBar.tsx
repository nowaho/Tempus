import { ProgressBar, type ProgressBarProps } from "@/shared/ui";
import { formatMinutes } from "@/shared/lib/utils/formatMinutes";

export type ActivityProgressBarProps = ProgressBarProps

export function ActivityProgressBar({value, max, label, color}: ActivityProgressBarProps) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className="flex min-w-0 flex-row items-center justify-between gap-3 sm:gap-[30px]">
      <div className="flex min-w-0 w-full flex-col gap-2">
        <p className="truncate">{label} <span className="text-[var(--custom-gray-400)]"> ({formatMinutes(value)} / {formatMinutes(max)})</span></p>
        <ProgressBar value={value} max={max} color={color}/>
      </div>
      <p className="shrink-0 font-bold text-[18px] sm:text-[20px]"> {Number(percent.toFixed(1))}%</p>
    </div>
  );
}
