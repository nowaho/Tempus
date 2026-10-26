export type ProgressBarProps = {
  value: number;
  max: number;
  label?: string;
  className?: string;
  color?: string;
};

export function ProgressBar({ value, max, label = "Progress", className = "",color = "bg-green-500" }: ProgressBarProps) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(percent)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`w-full rounded-full bg-neutral-900 ${className}`}
    >
      <div className="h-4 rounded-full bg-neutral-800">
        <div
          className={`h-full rounded-full transition-all duration-500 + ${color}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}




