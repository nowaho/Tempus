export type ProgressBarProps = {
  value: number;
  max: number;
  size?: "small" | "medium" | "large";
  label?: string;
  className?: string;
  color?: string;
};

export function ProgressBar(
  {
    value,
    max,
    label = "Progress",
    className = "",
    color = "bg-green-500" ,
    size = "medium",
  }: ProgressBarProps) {
  const percent =
    max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;

  const sizeClass = size === "small" ? "h-2" : size === "large" ? "h-6" : "h-4";
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(percent)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`w-full rounded-full bg-neutral-900 ${className}`}
    >
      <div className={`${sizeClass} rounded-full bg-neutral-800`}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${percent}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}




