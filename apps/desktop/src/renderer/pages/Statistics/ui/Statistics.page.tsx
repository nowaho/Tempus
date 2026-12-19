import { useState } from "react";
import { DatePeriodPicker } from "@/features/datePeriodPicker";
import { ActivityPeriodStatistic } from "@/widgets/ActivityPeriodStatistic";
import { getDefaultPeriodRange } from "../model/getDefaultPeriodRange";

function StatisticsPage() {
  const [range, setRange] = useState(getDefaultPeriodRange);

  return (
    <main
      className="flex w-full min-w-0 flex-col gap-6 text-foreground"
      aria-labelledby="statistics-title"
    >
      <div className="flex w-full justify-center">
        <DatePeriodPicker range={range} onChange={setRange} />
      </div>
      <ActivityPeriodStatistic range={range} />
    </main>
  );
}

export const Component = StatisticsPage;
