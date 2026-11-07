import { type Control, Controller } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ren/shared/ui/shadcn/select.tsx";
import type { FocusSessionFormValues } from "../model/focusSessionFormSchema";
import type { Activity } from "@ren/entities/Activity/types.ts";

interface ActivitySelectInputProps {
  control: Control<FocusSessionFormValues>;
  activities: Activity[];
  className?: string;
}

export function ActivitySelectInput({
  control,
  activities,
  className,
}: ActivitySelectInputProps) {
  return (
    <div className={className}>
      <label htmlFor="activity">Activity</label>
      <Controller
        name="activityId"
        control={control}
        render={({ field, fieldState }) => (
          <>
            <Select
              name={field.name}
              value={field.value}
              onValueChange={field.onChange}
            >
              <SelectTrigger
                id="activity"
                ref={field.ref}
                onBlur={field.onBlur}
                aria-invalid={fieldState.invalid}
                aria-describedby={
                  fieldState.error ? "activity-error" : undefined
                }
                className="w-full"
              >
                <SelectValue placeholder="Select an activity" />
              </SelectTrigger>
              <SelectContent>
                {activities.map((activity) => (
                  <SelectItem key={activity.id} value={activity.id}>
                    {activity.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {fieldState.error && (
              <p
                id="activity-error"
                role="alert"
                className="text-sm text-destructive"
              >
                {fieldState.error.message}
              </p>
            )}
          </>
        )}
      />
    </div>
  );
}
