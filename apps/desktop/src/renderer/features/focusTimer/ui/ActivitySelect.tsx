import { useFocusTimerContext } from "../model";
import type { FocusTimerPartProps } from "../ui";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ren/shared/ui/shadcn/select";
import { Icon } from "@ren/shared/ui/self";
import { twMerge } from "tailwind-merge";

export function Activity({ className }: FocusTimerPartProps) {
  const { isRunning, activity, activities, onActivitySelect } =
    useFocusTimerContext();
  if (!isRunning) return null;

  return (
    <Select
      value={activity?.id ?? ""}
      disabled={!onActivitySelect}
      onValueChange={(id) => {
        const selectedActivity = activities.find((option) => option.id === id);
        if (selectedActivity) onActivitySelect?.(selectedActivity);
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
        {activities.map((option) => (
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