import type { ReactNode } from "react";

export function StatisticsPreview({
  title,
  usage,
  children,
}: {
  title: string;
  usage: string;
  children: ReactNode;
}) {
  return (
    <section className="min-w-0 rounded-2xl border border-border p-5">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mb-5 mt-1 text-sm text-muted-foreground">{usage}</p>
      <div className="overflow-x-auto">{children}</div>
    </section>
  );
}
