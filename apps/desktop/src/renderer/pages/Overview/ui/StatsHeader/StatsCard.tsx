import { Icon } from "@ren/shared/ui/self/Icon";
import type { IconName } from "@ren/shared/model/icons";

export type StatsCardProps = {
  icon?: IconName;
  title: React.ReactNode;
  contain: React.ReactNode;
  className?: string;
};

export function StatsCard({ icon, title, contain, className }: StatsCardProps) {
  return (
    <article
      className={`flex flex-row gap-[22px] items-center ${className} p-[30px] min-w-[400px]`}
    >
      {icon && <Icon name={icon} width={60} height={60} />}
      <div className="flex flex-col gap-[4px] ">
        <p className="text-[var(--custom-gray-400)] text-[16px]">{title} </p>
        <p className=" text-[33px] font-bold">{contain} </p>
      </div>
    </article>
  );
}
