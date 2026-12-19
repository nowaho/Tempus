import type { ReactNode } from "react";

export function WeeklyStatisticStatsLayer({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex w-full min-w-0 flex-col justify-between gap-3 px-1 sm:flex-row sm:gap-[22px] sm:px-[30px]">
      {children}
    </div>
  );
}

export function WeeklyStatisticLayer({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex w-full min-w-0 flex-1 flex-col gap-[10px] p-4 sm:p-[30px] ${className}`}
    >
      {children}
    </div>
  );
}
