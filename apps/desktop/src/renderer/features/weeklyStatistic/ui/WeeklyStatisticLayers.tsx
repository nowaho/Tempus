import type { ReactNode } from "react";

export function WeeklyStatisticStatsLayer({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex flex-row gap-[22px] justify-between px-[30px]">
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
      className={`w-full flex flex-col min-w-[400px] gap-[10px] p-[30px] ${className}`}
    >
      {children}
    </div>
  );
}
