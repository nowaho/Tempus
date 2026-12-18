import type { Activity } from "@/entities/Activity";

/** One activity row of the period statistic. */
export interface ActivityStatisticItem {
  id: string;
  name: string;
  color?: string;
  plannedMinutes?: number;
  /** Completed focus time inside the selected period, pauses excluded. */
  totalMinutes: number;
}

export interface ActivityStatisticProps {
  items: Activity[];
  className?: string;
}
