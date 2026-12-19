import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export interface StatisticCardProps {
  title: string;
  children: ReactNode;
  ariaLabel?: string;
  className?: string;
}

/** Shared shell for statistic cards: same size, surface and padding. */
export function StatisticCard({
  title,
  children,
  ariaLabel,
  className = "",
}: StatisticCardProps) {
  return (
    <section
      className={twMerge(
        "flex h-[200px] w-full min-w-0 flex-col rounded-[24px] border border-border bg-surface p-5 sm:p-6",
        className,
      )}
      aria-label={ariaLabel ?? title}
    >
      <p className="text-sm text-[var(--foreground-secondary)]">{title}</p>
      {children}
    </section>
  );
}
