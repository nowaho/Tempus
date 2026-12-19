import { formatMinutes } from "@/shared/lib/utils/formatMinutes";
import { StatisticCard } from "@/shared/ui";
import { useMostActiveHours } from "../model";
import type { MostActiveHoursStatisticProps } from "../model";

function formatHour(hour: number): string {
  return `${String(hour % 24).padStart(2, "0")}:00`;
}

function getHourRangeLabel(hour: number): string {
  const endHour = hour + 1;
  const end =
    endHour === 24 ? "24:00" : `${String(endHour).padStart(2, "0")}:00`;
  return `${formatHour(hour)}–${end}`;
}

export function MostActiveHoursStatistic({
  range,
  className = "",
}: MostActiveHoursStatisticProps) {
  const { items, peak, isLoading, error } = useMostActiveHours(range);

  const maxFocusMs = items.reduce(
    (max, item) => Math.max(max, item.focusMs),
    0,
  );
  const hasData = maxFocusMs > 0;

  return (
    <StatisticCard
      title="Most active hours"
      ariaLabel="Most active hours statistic"
      className={className}
    >
      {error ? (
        <p className="flex min-h-0 flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
          Could not load most active hours.
        </p>
      ) : isLoading ? (
        <p className="flex min-h-0 flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
          Loading most active hours...
        </p>
      ) : !hasData || !peak ? (
        <p className="flex min-h-0 flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
          No sessions in this period.
        </p>
      ) : (
        <>
          <div className="mt-1 flex min-w-0 flex-col gap-1">
            <span className="whitespace-nowrap text-[30px] font-bold leading-none tracking-tight">
              {getHourRangeLabel(peak.hour)}
            </span>
            <span className="truncate text-xs leading-none text-[var(--foreground-secondary)]">
              {formatMinutes(Math.round(peak.focusMs / 60_000))} of focus
            </span>
          </div>

          <div
            className="mt-auto flex min-w-0 items-end gap-0.5"
            role="img"
            aria-label={`Focus time by hour of day, peak at ${getHourRangeLabel(
              peak.hour,
            )}`}
          >
            {items.map((item) => {
              const height =
                item.focusMs > 0
                  ? Math.max(8, Math.round((item.focusMs / maxFocusMs) * 100))
                  : 0;
              const isPeak = item.hour === peak.hour;

              return (
                <div
                  key={item.hour}
                  className="group relative flex min-w-0 flex-1 flex-col items-center gap-1"
                >
                  <div className="flex h-14 w-full items-end justify-center">
                    <div
                      className={
                        isPeak
                          ? "w-full rounded-[3px] bg-[var(--chart-bar)]"
                          : "w-full rounded-[3px] bg-[var(--chart-bar-muted)] transition-colors group-hover:bg-[var(--chart-bar)]"
                      }
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <span className="h-3 text-[9px] leading-none text-[var(--foreground-secondary)]">
                    {item.hour % 6 === 0 ? item.hour : ""}
                  </span>
                  <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 -translate-x-1/2 whitespace-nowrap rounded-md bg-[var(--chart-tooltip-bg)] px-2 py-1 text-xs text-[var(--chart-tooltip-title)] opacity-0 shadow-[var(--shadow-toast)] transition-opacity group-hover:opacity-100">
                    {getHourRangeLabel(item.hour)} ·{" "}
                    {formatMinutes(Math.round(item.focusMs / 60_000))}
                  </span>
                </div>
              );
            })}
          </div>
        </>
      )}
    </StatisticCard>
  );
}
