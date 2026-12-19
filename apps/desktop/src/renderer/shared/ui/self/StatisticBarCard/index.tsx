import { twMerge } from "tailwind-merge";

const totalFormatter = new Intl.NumberFormat("en-US");

export interface StatisticBarCardItem {
  /** Short axis label, e.g. `00`, `Mon`, `1–7`, `Jan`. */
  label: string;
  /** Full label shown in the tooltip. */
  rangeLabel: string;
  /** Inclusive bucket start (epoch ms). */
  from: number;
  /** Exclusive bucket end (epoch ms). */
  to: number;
  /** Count inside the bucket. */
  count: number;
}

export interface StatisticBarCardProps {
  title: string;
  items: readonly StatisticBarCardItem[];
  total: number;
  previousTotal: number;
  deltaPercent: number | null;
  isLoading: boolean;
  error: Error | null;
  emptyText?: string;
  loadingText?: string;
  errorText?: string;
  ariaLabel?: string;
  className?: string;
}

interface Trend {
  symbol: string;
  text: string;
  className: string;
}

function getTrend(
  deltaPercent: number | null,
  total: number,
  previousTotal: number,
): Trend | null {
  if (deltaPercent === null) {
    if (total > 0 && previousTotal === 0) {
      return {
        symbol: "▲",
        text: "new vs previous period",
        className: "text-success",
      };
    }
    return null;
  }

  if (deltaPercent > 0) {
    return {
      symbol: "▲",
      text: `${deltaPercent}% vs previous period`,
      className: "text-foreground",
    };
  }

  if (deltaPercent < 0) {
    return {
      symbol: "▼",
      text: `${Math.abs(deltaPercent)}% vs previous period`,
      className: "text-danger",
    };
  }

  return {
    symbol: "",
    text: "0% vs previous period",
    className: "text-[var(--foreground-secondary)]",
  };
}

export function  StatisticBarCard({
  title,
  items,
  total,
  previousTotal,
  deltaPercent,
  isLoading,
  error,
  emptyText = "No data in this period.",
  loadingText = "Loading statistic...",
  errorText = "Could not load statistic.",
  ariaLabel,
  className = "",
}: StatisticBarCardProps) {
  const maxCount = items.reduce((max, item) => Math.max(max, item.count), 0);
  const hasData = maxCount > 0;
  const trend = getTrend(deltaPercent, total, previousTotal);

  return (
    <section
      className={twMerge(
        "flex h-[200px] w-full min-w-0 flex-col rounded-[24px] border border-border bg-surface p-5 sm:p-6",
        className,
      )}
      aria-label={ariaLabel ?? title}
    >
      <p className="text-sm text-[var(--foreground-secondary)]">{title}</p>

      {error ? (
        <p className="flex min-h-0 flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
          {errorText}
        </p>
      ) : isLoading ? (
        <p className="flex min-h-0 flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
          {loadingText}
        </p>
      ) : (
        <>
          <div className="mt-1 flex min-w-0 items-baseline gap-2">
            <span className="text-[36px] font-bold leading-none tracking-tight">
              {totalFormatter.format(total)}
            </span>
            {trend && (
              <span
                className={twMerge(
                  "truncate text-xs leading-none",
                  trend.className,
                )}
              >
                {trend.symbol && <span aria-hidden="true">{trend.symbol} </span>}
                {trend.text}
              </span>
            )}
          </div>

          {hasData ? (
            <div
              className="mt-auto flex min-w-0 items-end gap-1"
              role="img"
              aria-label={`${title} by bucket: ${total} total`}
            >
              {items.map((item) => {
                const height =
                  item.count > 0
                    ? Math.max(8, Math.round((item.count / maxCount) * 100))
                    : 0;
                const isMax = item.count > 0 && item.count === maxCount;

                return (
                  <div
                    key={`${item.from}-${item.to}`}
                    className="group relative flex min-w-0 flex-1 flex-col items-center gap-1.5"
                  >
                    <div className="flex h-16 w-full items-end justify-center">
                      <div
                        className={twMerge(
                          "w-full max-w-8 rounded-[4px] transition-colors",
                          isMax
                            ? "bg-[var(--chart-bar)]"
                            : "bg-[var(--chart-bar-muted)] group-hover:bg-[var(--chart-bar)]",
                        )}
                        style={{ height: `${height}%` }}
                      />
                    </div>
                    <span className="w-full truncate text-center text-[11px] leading-none text-[var(--foreground-secondary)]">
                      {item.label}
                    </span>
                    <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 -translate-x-1/2 whitespace-nowrap rounded-md bg-[var(--chart-tooltip-bg)] px-2 py-1 text-xs text-[var(--chart-tooltip-title)] opacity-0 shadow-[var(--shadow-toast)] transition-opacity group-hover:opacity-100">
                      {item.rangeLabel} · {item.count}{" "}
                      {item.count === 1 ? "session" : "sessions"}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="flex min-h-0 flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
              {emptyText}
            </p>
          )}
        </>
      )}
    </section>
  );
}
