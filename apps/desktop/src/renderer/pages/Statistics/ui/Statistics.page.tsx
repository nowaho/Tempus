import { useState } from "react";
import { DatePeriodPicker } from "@/features/datePeriodPicker";
import { SessionsActiveChart } from "@/features/SessionsActiveChart";
import { ActivityPeriodStatistic } from "@/widgets/ActivityPeriodStatistic";
import { getDefaultPeriodRange } from "../model/getDefaultPeriodRange";

function StatisticsPage() {
  const [range, setRange] = useState(getDefaultPeriodRange);

  return (
    <main
      className="flex h-full min-h-0 w-full min-w-0 flex-col gap-6 overflow-y-auto pr-1 text-foreground"
      aria-labelledby="statistics-title"
    >
      <div className="sticky top-0 z-10 flex w-full justify-center rounded-2xl py-z">
        <DatePeriodPicker range={range} onChange={setRange} />
      </div>
      <ActivityPeriodStatistic range={range} />
      <SessionsActiveChart range={range} />
    </main>
  );
}

export const Component = StatisticsPage;
