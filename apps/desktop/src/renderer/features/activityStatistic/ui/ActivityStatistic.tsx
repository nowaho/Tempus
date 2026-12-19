import { useState } from "react";
import { ActivityProgressBar } from "@/entities/Activity";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/shared/ui";
import { formatMinutes } from "@/shared/lib/utils/formatMinutes";
import { getPercent } from "@/shared/lib/utils/percent";
import { twMerge } from "tailwind-merge";
import type { ActivityStatisticItem, ActivityStatisticProps } from "../model";

const MAX_VISIBLE_ITEMS = 8;

export function ActivityStatistic({
  items,
  className = "",
}: ActivityStatisticProps) {
  const [showAllOpen, setShowAllOpen] = useState(false);
  const displayedItems = items.slice(0, MAX_VISIBLE_ITEMS);
  const hasMoreItems = items.length > MAX_VISIBLE_ITEMS;
  const totalMinutes = items.reduce(
    (sum, item) => sum + item.totalMinutes,
    0,
  );

  const renderItem = (item: ActivityStatisticItem) => (
    <li key={item.id}>
      <ActivityProgressBar
        variant="inline"
        label={item.name}
        color={item.color}
        percent={getPercent(item.totalMinutes, totalMinutes)}
        timeText={formatMinutes(item.totalMinutes)}
      />
    </li>
  );

  return (
    <div
      className={twMerge(
        "relative flex h-[370px] max-h-[370px] w-full max-w-[640px] shrink-0 flex-col rounded-2xl border border-border px-5 py-[30px]",
        className,
      )}
    >
      {displayedItems.length === 0 ? (
        <p className="flex min-h-0 flex-1 items-center justify-center text-sm text-[var(--foreground-secondary)]">
          No activity data yet.
        </p>
      ) : (
        <ul className="grid min-h-0 flex-1 content-center gap-5">
          {displayedItems.map(renderItem)}
        </ul>
      )}

      {hasMoreItems && (
        <Button
          variant="outline"
          size="none"
          onClick={() => setShowAllOpen(true)}
          className="absolute bottom-[3px] left-1/2 -translate-x-1/2 rounded-xl border-border px-4 py-1 text-sm leading-none text-[var(--foreground-secondary)] hover:bg-secondary hover:text-foreground"
        >
          Show all ({items.length})
        </Button>
      )}

      <Dialog open={showAllOpen} onOpenChange={setShowAllOpen}>
        <DialogContent className="max-w-2xl border-0 p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex flex-col gap-6 p-6 sm:p-8">
            <header className="space-y-1 pr-8">
              <DialogTitle className="text-2xl font-bold">
                All activities
              </DialogTitle>
              <DialogDescription>
                Focus time for every activity in the selected period.
              </DialogDescription>
            </header>
            <ul className="grid gap-5">{items.map(renderItem)}</ul>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
