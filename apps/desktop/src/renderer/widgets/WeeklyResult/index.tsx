import { WeeklyChartJs } from "@ren/shared/ui/WeeklyChart";

const LABELS = ["M", "T", "W", "T", "F", "S", "S"];
const HOURS = [2, 5.8, 3.1, 1.9, 3.9, 3.1, 4.9];

export function WeeklyResult() {
  return <div className="w-fit flex flex-col gap-[25px] p-[30px] c-border-t">
    <p className="boardsTitle">Weekly statistic </p>
    <WeeklyChartJs labels={LABELS} hours={HOURS}/>

  </div>;
}