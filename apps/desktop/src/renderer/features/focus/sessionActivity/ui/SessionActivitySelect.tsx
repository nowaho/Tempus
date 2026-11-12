import { X } from "lucide-react";
import { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { mockActivities } from "@ren/entities/Activity";
import { changeActivity, selectCurrentSession } from "@ren/entities/Session";
import { Button } from "@ren/shared/ui/shadcn/button";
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
  const triggerRef = useRef<HTMLButtonElement>(null);

  if (!session || session.endedAt !== null) return null;

  return (
    <div className="flex items-center gap-2">
      <Select
        value={session.activity?.id ?? ""}
        onValueChange={(id) => {
          const activity = mockActivities.find((option) => option.id === id);
          if (activity) dispatch(changeActivity(activity));
        }}
      >
        <SelectTrigger
          ref={triggerRef}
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
      {session.activity && (
        <Button
          variant="black"
          size="icon"
          className="border border-input shadow-xs dark:hover:bg-input/50"
          aria-label="Clear activity"
          title="Clear activity"
          onClick={() => {
            dispatch(changeActivity(null));
            triggerRef.current?.focus();
          }}
        >
          <X size={16} className="text-muted-foreground" aria-hidden="true" />
        </Button>
      )}
    </div>
  );
}
