import { Icon } from "@/shared/ui";
import type { IconName } from "@/shared/model/icons";

export type StatsCardProps = {
  icon?: IconName;
  title: React.ReactNode;
  contain: React.ReactNode;
  className?: string;
};

export function StatsCard({ icon, title, contain, className }: StatsCardProps) {
  return (
    <article
      className={`flex min-w-0 flex-row items-center gap-2 p-3 2xl:gap-[22px] 2xl:p-[30px] ${className}`}
    >
      {icon && (
        <Icon name={icon} className="size-10 shrink-0 2xl:size-[60px]" />
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-1 2xl:gap-[4px]">
        <p className="text-[14px] text-[var(--foreground-secondary)] 2xl:text-[16px]">
          {title}
        </p>
        <p
          className="truncate text-[24px] font-bold 2xl:text-[33px]"
          title={typeof contain === "string" ? contain : undefined}
        >
          {contain}
        </p>
      </div>
    </article>
  );
}
