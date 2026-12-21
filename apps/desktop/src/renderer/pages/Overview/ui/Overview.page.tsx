import { ActivityPlan } from "@/widgets/ActivityPlan";
import { WeeklyResult } from "@/widgets/WeeklyResult";
import { SessionTableWidget } from "@/widgets/SessionTableWidget";
import { StatsHeader, MiniFocusTimer } from "./index";
import { motion } from "framer-motion";

function OverviewPage() {
  return (
    <motion.main 
      className="flex w-full min-w-0 flex-col h-fit"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <StatsHeader />
      <div className="grid w-full grid-cols-1 min-[1400px]:grid-cols-2">
        <MiniFocusTimer className="c-border-t" />
        <SessionTableWidget
          className="c-border-t min-[1400px]:border-l min-[1400px]:border-[var(--border-subtle)]"
          variant="short"
        />
      </div>
      <div className="flex w-full flex-col xl:flex-row">
        <ActivityPlan
          className="c-border-t xl:border-r xl:border-[var(--border-subtle)]"
          actionClassName="c-border-b"
        />
        <WeeklyResult className="c-border-t min-w-0 flex-1" />
      </div>
    </motion.main>
  )
}

export const Component = OverviewPage
