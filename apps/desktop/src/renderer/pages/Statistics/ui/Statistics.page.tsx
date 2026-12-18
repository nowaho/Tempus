import { ActivityPeriodStatistic } from "@/widgets/ActivityPeriodStatistic";

function StatisticsPage() {
  return (
    <main
      className="flex w-full min-w-0 flex-col gap-6 text-foreground"
      aria-labelledby="statistics-title"
    >
      <ActivityPeriodStatistic />
    </main>
  );
}

export const Component = StatisticsPage;
