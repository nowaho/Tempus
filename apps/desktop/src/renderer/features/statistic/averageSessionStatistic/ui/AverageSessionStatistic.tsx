import { formatMinutes } from "@/shared/lib/utils/formatMinutes";
import { StatisticCard } from "@/shared/ui";
import { useAverageSession } from "../model";
import type { AverageSessionStatisticProps } from "../model";

export function AverageSessionStatistic({
  range,
  className = "",
}: AverageSessionStatisticProps) {
  const {
    averageMs,
    medianMs,
    sessionCount,
    longestSession,
    isLoading,
    error,
  } = useAverageSession(range);

  return (
    <StatisticCard
      title="Average session"
      ariaLabel="Average session statistic"
      className={className}
    >
      {error ? (
        <p className="flex min-h-0 flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
          Could not load average session.
        </p>
      ) : isLoading ? (
        <p className="flex min-h-0 flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
          Loading average session...
        </p>
      ) : sessionCount === 0 || !longestSession ? (
        <p className="flex min-h-0 flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
          No sessions in this period.
        </p>
      ) : (
        <>
          <div className="mt-1 flex min-w-0 items-baseline gap-2">
            <span className="text-[36px] font-bold leading-none tracking-tight">
              {formatMinutes(Math.round(averageMs / 60_000))}
            </span>
            <span className="truncate text-xs leading-none text-[var(--foreground-secondary)]">
              median {formatMinutes(Math.round(medianMs / 60_000))}
            </span>
          </div>

          <div className="mt-auto min-w-0">
            <p className="text-xs text-[var(--foreground-secondary)]">
              Longest session
            </p>
            <p className="mt-1 flex min-w-0 items-center gap-1.5 text-sm text-foreground">
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full bg-[var(--chart-bar)]"
                style={
                  longestSession.activityColor
                    ? { backgroundColor: longestSession.activityColor }
                    : undefined
                }
              />
              <span className="truncate">
                {formatMinutes(Math.round(longestSession.durationMs / 60_000))}
                <span className="text-[var(--foreground-secondary)]">
                  {" · "}
                  {longestSession.activityName}
                </span>
              </span>
            </p>
          </div>
        </>
      )}
    </StatisticCard>
  );
}
