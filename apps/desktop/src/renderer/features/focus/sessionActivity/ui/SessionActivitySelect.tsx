import { useDispatch, useSelector } from "react-redux";
import { mockActivities } from "@ren/entities/Activity";
import { changeActivity, selectCurrentSession } from "@ren/entities/Session";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ren/shared/ui/shadcn/select";
import { Icon } from "@ren/shared/ui/self";
import { twMerge } from "tailwind-merge";

export function SessionActivitySelect({ className }: { className?: string }) {
  const dispatch = useDispatch();
  const session = useSelector(selectCurrentSession);

  if (!session || session.endedAt !== null) return null;

  return (
    <Select
      value={session.activity?.id ?? ""}
      onValueChange={(id) => {
        const activity = mockActivities.find((option) => option.id === id);
        if (activity) dispatch(changeActivity(activity));
      }}
    >
      <SelectTrigger
        aria-label="Session activity"
        className={twMerge(
          "gap-3 rounded-2xl bg-[var(--custom-gray-800)] px-[26px] text-[16px] font-bold",
          className,
        )}
      >
        <SelectValue placeholder="Select Activity" />
      </SelectTrigger>
      <SelectContent
        position="popper"
        align="start"
        className="w-[var(--radix-select-trigger-width)] min-w-0"
      >
        {mockActivities.map((option) => (
          <SelectItem key={option.id} value={option.id}>
            <span className="flex items-center gap-3">
              {option.icon && <Icon name={option.icon} />}
              {option.name}
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
