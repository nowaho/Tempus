import {ActivitiesBtn} from "@ren/shared/ui/ActivitiesBtn";
import { formatTime } from "@ren/shared/utils/formatTime";
import {PlusIcon} from '@ren/assets'
import type {Activity} from "@ren/entities/Activity/types";

interface FocusTimerProps {
  seconds: number
  activity: Activity
  onActivitySelect: (activity: Activity) => void
  onCreateActivity: () => void
}

export function FocusTimer({ seconds, activity, onCreateActivity, onActivitySelect }: FocusTimerProps) {
  return (
    <div className="flex flex-col gap-[20px] items-center">
      <p>Focus Timer</p>
      <span className="text-[64px] font-bold">{formatTime(seconds)}</span>
      <div className="flex flex-col gap-[20px]">
        <ActivitiesBtn onClick={() => onActivitySelect(activity)} className="gap-3 font-bold">
          {activity?.icon ?? '▣'} <span>{activity?.name ?? 'Select Activity'}</span>
        </ActivitiesBtn>
        <ActivitiesBtn onClick={onCreateActivity} className="gap-3 font-bold">
          <PlusIcon /> <span> Create Activity </span>
        </ActivitiesBtn>
      </div>
    </div>
  );
}