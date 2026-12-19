import { StatisticBarCard } from "@/shared/ui";
import { useSessionsCreated } from "../model";
import type { SessionsCreatedStatisticProps } from "../model";

export function SessionsCreatedStatistic({
  range,
  className = "",
}: SessionsCreatedStatisticProps) {
  const { items, total, previousTotal, deltaPercent, isLoading, error } =
    useSessionsCreated(range);

  return (
    <StatisticBarCard
      title="Sessions created"
      ariaLabel="Sessions created statistic"
      items={items}
      total={total}
      previousTotal={previousTotal}
      deltaPercent={deltaPercent}
      isLoading={isLoading}
      error={error}
      loadingText="Loading sessions statistic..."
      errorText="Could not load sessions statistic."
      emptyText="No sessions in this period."
      className={className}
    />
  );
}
