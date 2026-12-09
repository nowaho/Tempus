import type { Activity } from "../types";
import { formatMinutes } from "@/shared/lib/utils/formatMinutes";
import { Icon, ProgressBar } from "@/shared/ui/self"

export function ActivityCard(
  {
    icon,
    name,
    description,
    plannedMinutes,
    totalMinutes = 0,
    color
  } : Activity) {
  return (
    <article className="flex flex-col items-center justify-center
    h-[350px] gap-2 p-10 min-w-[300px] max-w-[500px] w-full
    rounded-[30px] glass-effect"
    >
      <div className="flex flex-row justify-center p-6 glass-effect rounded-full">
        <Icon name={icon} aspectRatio={1} height={60}/>
      </div>
      <p>{name}</p>
      <p className="text-[16px] font-normal text-[var(--custom-gray-400)]">{description}</p>
      {plannedMinutes && (
        <>
          <div className="flex flex-row justify-center">
            <p className="text-[16px] font-bold text-[var(--custom-gray-400)]">
              {formatMinutes(totalMinutes)} / {formatMinutes(plannedMinutes)}
            </p>
          </div>
          <ProgressBar color={color} size={"small"} value={totalMinutes} max={plannedMinutes} />
        </>
      )}
    </article>
  );
}
