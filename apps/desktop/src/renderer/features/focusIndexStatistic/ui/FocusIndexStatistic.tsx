import { ProgressBar, StatisticCard } from "@/shared/ui";
import { useFocusIndex } from "../model";
import type { FocusIndexStatisticProps } from "../model";

interface FocusIndexStatus {
  minIndex: number;
  label: string;
  className: string;
  progressColor: string;
}

const FOCUS_INDEX_STATUSES: FocusIndexStatus[] = [
  {
    minIndex: 100,
    label: "BEST",
    className: "text-best font-bold",
    progressColor: "var(--best)",
  },
  {
    minIndex: 80,
    label: "Perfect result",
    className: "text-success font-bold",
    progressColor: "var(--success)",
  },
  {
    minIndex: 60,
    label: "Good focus",
    className: "text-foreground",
    progressColor: "var(--foreground)",
  },
  {
    minIndex: 40,
    label: "Average focus",
    className: "text-[var(--foreground-secondary)]",
    progressColor: "var(--foreground-secondary)",
  },
  {
    minIndex: 20,
    label: "Low focus",
    className: "text-danger",
    progressColor: "var(--danger)",
  },
  {
    minIndex: 0,
    label: "Very low focus",
    className: "text-danger",
    progressColor: "var(--danger)",
  },
];

function getFocusIndexStatus(index: number): FocusIndexStatus {
  return (
    FOCUS_INDEX_STATUSES.find((status) => index >= status.minIndex) ??
    FOCUS_INDEX_STATUSES[FOCUS_INDEX_STATUSES.length - 1]
  );
}

export function FocusIndexStatistic({
  range,
  className = "",
}: FocusIndexStatisticProps) {
  const { index, longSessionShare, sessionCount, isLoading, error } =
    useFocusIndex(range);
  const status = getFocusIndexStatus(index);

  return (
    <StatisticCard
      title="Focus index"
      ariaLabel="Focus index statistic"
      className={className}
    >
      {error ? (
        <p className="flex min-h-0 flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
          Could not load focus index.
        </p>
      ) : isLoading ? (
        <p className="flex min-h-0 flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
          Loading focus index...
        </p>
      ) : sessionCount === 0 ? (
        <p className="flex min-h-0 flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
          No sessions in this period.
        </p>
      ) : (
        <>
          <div className="mt-1 flex min-w-0 items-baseline gap-1.5">
            <span className="text-[36px] font-bold leading-none tracking-tight">
              {index}
            </span>
            <span className="text-sm text-[var(--foreground-secondary)]">
              / 100
            </span>
          </div>

          <ProgressBar
            percent={index}
            size="small"
            label="Focus index"
            color={status.progressColor}
            className="mt-3"
          />

          <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
            {longSessionShare}% of sessions longer than 30 min
          </p>

          <p className={`mt-2 text-2xl ${status.className}`}>{status.label}</p>
        </>
      )}
    </StatisticCard>
  );
}
