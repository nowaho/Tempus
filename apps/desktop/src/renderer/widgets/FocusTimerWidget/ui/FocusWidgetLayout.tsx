import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export function FocusWidgetLayout({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={twMerge(
        `relative flex flex-row items-center justify-around
      gap-5 p-[20px] w-full
      `,
        className,
      )}
    >
      {children}
    </section>
  );
}
