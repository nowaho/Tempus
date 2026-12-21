import { useState } from "react";
import { DatePeriodPicker } from "@/features/statistic/datePeriodPicker";
import { AverageSessionStatistic } from "@/features/statistic/averageSessionStatistic";
import { FocusIndexStatistic } from "@/features/statistic/focusIndexStatistic";
import { MostActiveHoursStatistic } from "@/features/statistic/mostActiveHoursStatistic";
import { SessionsActiveChart } from "@/features/statistic/SessionsActiveChart";
import { SessionsCreatedStatistic } from "@/features/statistic/sessionsCreatedStatistic";
import { ActivityPeriodStatistic } from "@/widgets/ActivityPeriodStatistic";
import { getDefaultPeriodRange } from "../model/getDefaultPeriodRange";
import { motion, AnimatePresence } from "framer-motion";

function StatisticsPage() {
  const [range, setRange] = useState(getDefaultPeriodRange);

  return (
    <motion.main
      className="flex w-full min-w-0 flex-col gap-6 pb-6 text-foreground"
      aria-labelledby="statistics-title"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="sticky top-0 z-10 flex w-full justify-center rounded-2xl py-z">
        <DatePeriodPicker range={range} onChange={setRange} className=" shadow-[var(--shadow-sticky)]"/>
      </div>
      
      <AnimatePresence mode="wait">
        <motion.div
          key={`${range.from}-${range.to}`}
          initial={{ opacity: 0, scale: 0.98, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: -10 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex w-full min-w-0 flex-col gap-6"
        >
          <div className="flex w-full min-w-0 flex-wrap gap-6">
            <SessionsCreatedStatistic
              range={range}
              className="max-w-[calc(25%-1.125rem)]"
            />
            <FocusIndexSessionStaticWrapper
              range={range}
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
        </motion.div>
      </AnimatePresence>
    </motion.main>
  );
}

function FocusIndexSessionStaticWrapper({ range }: { range: any }) {
  return (
    <FocusIndexStatistic
      range={range}
      className="max-w-[calc(25%-1.125rem)]"
    />
  );
}

export const Component = StatisticsPage;
