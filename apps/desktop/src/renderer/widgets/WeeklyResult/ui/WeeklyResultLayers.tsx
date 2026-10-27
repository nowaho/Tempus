export function WeeklyResultStatsLayer({children}: {children: React.ReactNode}) {
  return <div className="flex flex-row gap-[22px] justify-between px-[30px]">
    {children}
  </div>;
}
export function WeeklyResultLayer({children}: {children: React.ReactNode}) {
  return <div className="w-full flex flex-col w-min-[400px] gap-[10px] p-[30px] c-border-t">
    {children}
  </div>;
}