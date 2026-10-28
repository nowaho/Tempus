export type StatsCardProps = {
  icon: Icon;
  title: React.ReactNode;
  contain: React.ReactNode;
  className?: string
}

export function StatsCard({icon, title, contain, className}: StatsCardProps) {
  return (
    <article className={`flex flex-row gap-[22px] items-center ${className} p-[30px] min-w-[400px]`}>
      {icon}
      <div className="flex flex-col gao-[12px] ">
        <p className="text-[var(--custom-gray-400)] text-[16px]">{title} </p>
        <p className=" text-[33px] font-bold">{contain} </p>
      </div>
    </article>
  );
}