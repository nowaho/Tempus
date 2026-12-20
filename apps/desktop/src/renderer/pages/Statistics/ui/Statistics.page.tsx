import { useState } from "react";
import { DatePeriodPicker } from "@/features/statistic/datePeriodPicker";
import { AverageSessionStatistic } from "@/features/statistic/averageSessionStatistic";
import { FocusIndexStatistic } from "@/features/statistic/focusIndexStatistic";
import { MostActiveHoursStatistic } from "@/features/statistic/mostActiveHoursStatistic";
import { SessionsActiveChart } from "@/features/statistic/SessionsActiveChart";
import { SessionsCreatedStatistic } from "@/features/statistic/sessionsCreatedStatistic";
import { ActivityPeriodStatistic } from "@/widgets/ActivityPeriodStatistic";
import { getDefaultPeriodRange } from "../model/getDefaultPeriodRange";

function StatisticsPage() {
  const [range, setRange] = useState(getDefaultPeriodRange);

  return (
    <main
      className="flex w-full min-w-0 flex-col gap-6 pb-6 text-foreground"
      aria-labelledby="statistics-title"
    >
      <div className="sticky top-0 z-10 flex w-full justify-center rounded-2xl py-z">
        <DatePeriodPicker range={range} onChange={setRange} className=" shadow-[var(--shadow-sticky)]"/>
      </div>
      <div className="flex w-full min-w-0 flex-wrap gap-6">
        <SessionsCreatedStatistic
          range={range}
          className="max-w-[calc(25%-1.125rem)]"
        />
        <FocusIndexStatistic
          range={range}
          className="max-w-[calc(25%-1.125rem)]"
        />
        <AverageSessionStatistic
          range={range}
          className="max-w-[calc(25%-1.125rem)]"
        />
        <MostActiveHoursStatistic
          range={range}
          className="max-w-[calc(25%-1.125rem)]"
        />
      </div>
      <ActivityPeriodStatistic range={range} />
      <SessionsActiveChart range={range} />
    </main>
  );
}

export const Component = StatisticsPage;
