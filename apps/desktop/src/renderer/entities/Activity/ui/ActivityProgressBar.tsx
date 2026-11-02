import { ProgressBar, type ProgressBarProps } from "@ren/shared/ui/self/ProgressBar";
import { formatMinutes } from "@ren/shared/utils/formatMinutes";

export type ActivityProgressBarProps = ProgressBarProps

export function ActivityProgressBar({value, max, label, color}: ActivityProgressBarProps) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className="flex flex-row gap-[30px] items-center justify-between">
      <div className="flex flex-col w-full gap-2">
        <p>{label} <span className="text-[var(--custom-gray-400)]"> ({formatMinutes(value)} / {formatMinutes(max)})</span></p>
        <ProgressBar value={value} max={max} color={color}/>
      </div>
      <p className="font-bold text-[20px]"> {Number(percent.toFixed(1))}%</p>
    </div>
  );
}
