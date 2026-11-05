import { StatisticTable } from "@ren/entities/statistic/ui/StatisticTable.tsx";

const data = {
  headers: ["End Session", "Activities", "Time"],
  items: [
    ["16.10.2026", "Design", "40h"],
    ["16.10.2026", "Design", "40h"],
    ["16.10.2026", "Design", "40h"],
    ["16.10.2026", "Design", "40h"],
    ["16.10.2026", "Design", "40h"],
    ["16.10.2026", "Design", "40h"],
  ]
}

export function RecentSession() {
  return(
    <div className=" min-w-[400px] h-[350px] flex flex-col items-center gap-[20px] p-[20px] c-border-t c-border-l ">
      <p className="boardsTitle">Recent Sessions</p>
      <StatisticTable headers={data.headers} items={data.items} />
    </div>
  )
}
