import { X } from "lucide-react";
import { useId, useRef, type RefCallback } from "react";
import { twMerge } from "tailwind-merge";
import type { Activity } from "@ren/entities/Activity";
import { Button } from "@ren/shared/ui/shadcn/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ren/shared/ui/shadcn/select";
import { Icon } from "@ren/shared/ui/self";

const NO_ACTIVITY = "__no_activity__";

interface ActivitySelectInputProps {
  activities: readonly Activity[];
  value: string;
  onValueChange: (activityId: string) => void;
  variant?: "form" | "inline";
  name?: string;
  label?: string;
  ariaLabel?: string;
  placeholder?: string;
  error?: string;
  onBlur?: () => void;
  inputRef?: RefCallback<HTMLButtonElement>;
  className?: string;
  triggerClassName?: string;
}

export function ActivitySelectInput({
  activities,
  value,
  onValueChange,
  variant = "form",
  name,
  label,
  ariaLabel = "Activity",
  placeholder = "Select an activity",
  error,
  onBlur,
  inputRef,
  className,
  triggerClassName,
}: ActivitySelectInputProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inline = variant === "inline";

  return (
    <div className={twMerge(inline && "flex items-center gap-2", className)}>
      {label && <label htmlFor={id}>{label}</label>}
      <Select
        name={name}
        value={value}
        onValueChange={(id) => onValueChange(id === NO_ACTIVITY ? "" : id)}
      >
        <SelectTrigger
          id={id}
          ref={(element) => {
            triggerRef.current = element;
            inputRef?.(element);
          }}
          onBlur={onBlur}
          aria-label={label ? undefined : ariaLabel}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={twMerge(
            inline
              ? "gap-3 rounded-2xl bg-[var(--custom-gray-800)] px-[26px] text-[16px] font-bold"
              : "w-full",
            triggerClassName,
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent
          position={inline ? "popper" : "item-aligned"}
          align={inline ? "start" : "center"}
          className={
            inline ? "w-[var(--radix-select-trigger-width)] min-w-0" : undefined
          }
        >
          {!inline && <SelectItem value={NO_ACTIVITY}>No activity</SelectItem>}
          {activities.map((activity) => (
            <SelectItem key={activity.id} value={activity.id}>
              {inline ? (
                <span className="flex items-center gap-3">
                  {activity.icon && <Icon name={activity.icon} />}
                  {activity.name}
                </span>
              ) : (
                activity.name
              )}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {inline && value && (
        <Button
          type="button"
          variant="black"
          size="icon"
          className="border border-input shadow-xs dark:hover:bg-input/50"
          aria-label="Clear activity"
          title="Clear activity"
          onClick={() => {
            onValueChange("");
            triggerRef.current?.focus();
          }}
        >
          <X size={16} className="text-muted-foreground" aria-hidden="true" />
        </Button>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
