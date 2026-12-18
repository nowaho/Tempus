export interface ActivityAndTime {
  id: string;
  name: string;
  /** Time spent on the activity in minutes. */
  time: number;
  color?: string;
}

export interface ActivityDistributionProps {
  activitiesAndTime: ActivityAndTime[];
  /** Total activity time in minutes. Defaults to the sum of all slices. */
  totalTimeActivity?: number;
  centerLabel?: string;
  className?: string;
}
