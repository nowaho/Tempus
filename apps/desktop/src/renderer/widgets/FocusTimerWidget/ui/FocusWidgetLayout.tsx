import type { ReactNode } from "react";

export function FocusWidgetLayout({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`flex flex-row items-center justify-around
      gap-5 p-[20px] w-full h-[350px]
      ${className}`}
    >
      {children}
    </section>
  );
}
