import type { TimelineRange } from "./timeline";

export const timelineRanges = [
  { value: "8h", label: "Last 8 hours" },
  { value: "16h", label: "Last 16 hours" },
  { value: "day", label: "Day" },
] as const satisfies readonly { value: TimelineRange; label: string }[];
