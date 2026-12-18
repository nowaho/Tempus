import { useState } from "react";
import { ActivityPeriodStatistic } from "@/widgets/ActivityPeriodStatistic";
import { getDefaultPeriodRange } from "../model/getDefaultPeriodRange";

function StatisticsPage() {
  const [range] = useState(getDefaultPeriodRange);

  return (
    <main
      className="flex w-full min-w-0 flex-col gap-6 text-foreground"
      aria-labelledby="statistics-title"
    >
      <ActivityPeriodStatistic range={range} />
    </main>
  );
}

export const Component = StatisticsPage;
