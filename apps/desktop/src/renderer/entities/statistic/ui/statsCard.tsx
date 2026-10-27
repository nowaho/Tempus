export type StatsCardProps = {
  icon: Icon;
  title: React.ReactNode;
  contain: React.ReactNode;
  className?: string
}

export function StatsCard({icon, title, contain}: StatsCardProps) {
  return (
    <article className="flex flex-row gap-[22px]">
      {icon}
      <div className="flex flex-col gao-[12px]">
        {title}
        {contain}
      </div>
    </article>);
}