/** Clamped percentage of `value` in `max` (0–100); `0` when `max <= 0`. */
export function getPercent(value: number, max: number): number {
  if (max <= 0) return 0;
  return Math.min(100, Math.max(0, (value / max) * 100));
}
