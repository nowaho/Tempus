import { ProgressBar } from "@ren/shared/ui/progressBar";

export interface ActivityProgressBarProps {
  value: number;
  max: number;
  label: string;
}

export function ActivityProgressBar({value, max, label}: ActivityProgressBarProps) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className="flex flex-row gap-2 items-center justify-between">
      <div className="flex flex-col">
        <h1>{label} {value}/{max}</h1>
        <ProgressBar value={max} max={value} />
      </div>
      <p> {percent}</p>
    </div>
  );
}