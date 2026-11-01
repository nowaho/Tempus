import { ProgressBar, type ProgressBarProps } from "@ren/shared/ui/self/ProgressBar";

export type ActivityProgressBarProps = ProgressBarProps

export function ActivityProgressBar({value, max, label, color}: ActivityProgressBarProps) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className="flex flex-row gap-[30px] items-center justify-between">
      <div className="flex flex-col w-full gap-2">
        <p>{label} <span className="text-[var(--custom-gray-400)]"> ({value}/{max})</span></p>
        <ProgressBar value={value} max={max} color={color}/>
      </div>
      <p className="font-bold text-[20px]"> {percent}%</p>
    </div>
  );
}