import { motion } from "framer-motion";

export type ProgressBarProps = {
  /** Progress percentage from 0 to 100. */
  percent: number;
  size?: "small" | "medium" | "large";
  label?: string;
  className?: string;
  color?: string;
};

export function ProgressBar({
  percent,
  label = "Progress",
  className = "",
  color = "var(--progress-default)",
  size = "medium",
}: ProgressBarProps) {
  const clampedPercent = Number.isFinite(percent)
    ? Math.min(100, Math.max(0, percent))
    : 0;

  const sizeClass =
    size === "small" ? "h-2" : size === "large" ? "h-6" : "h-4";
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(clampedPercent)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`w-full rounded-full bg-[var(--progress-track)] ${className}`}
    >
      <div className={`${sizeClass} rounded-full bg-[var(--progress-inner)] overflow-hidden`}>
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${clampedPercent}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ backgroundColor: color }}
        />
      </div>
    </div>
  );
}
