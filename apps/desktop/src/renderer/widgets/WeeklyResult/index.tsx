import { WeeklyChartJs } from "@ren/entities/statistic/ui";
import { BestActive, WeeklyAverage, WeeklyResultLayer, WeeklyResultStatsLayer, WeeklyResultTitle } from "./ui";

const LABELS = ["M", "T", "W", "T", "F", "S", "S"];
const HOURS = [2, 5.8, 3.1, 1.9, 3.9, 3.1, 4.9];

export function WeeklyResult({ className }: { className?: string }) {
  return <WeeklyResultLayer className={className}>
    <WeeklyResultTitle text={"Weekly statistic"}/>
    <WeeklyChartJs labels={LABELS} hours={HOURS}/>
    <WeeklyResultStatsLayer>
      <WeeklyAverage time={"2h 30min"} />
      <BestActive date={"Sun 16 October"} hours={"2h 30min"}/>
    </WeeklyResultStatsLayer>
  </WeeklyResultLayer>;
}
