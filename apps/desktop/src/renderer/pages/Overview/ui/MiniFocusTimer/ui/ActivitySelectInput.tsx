import { type Control, Controller } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ren/shared/ui/shadcn/select.tsx";
import type { MiniFocusTimerFormValues } from "../model/miniFocusTimerFormSchema";
import type { Activity } from "@ren/entities/Activity/types.ts";

const NO_ACTIVITY = "__no_activity__";

interface ActivitySelectInputProps {
  control: Control<MiniFocusTimerFormValues>;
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
      <label htmlFor="activity">Activity (optional)</label>
      <Controller
        name="activityId"
        control={control}
        render={({ field, fieldState }) => (
          <>
            <Select
              name={field.name}
              value={field.value ?? ""}
              onValueChange={(value) =>
                field.onChange(value === NO_ACTIVITY ? "" : value)
              }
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
                <SelectItem value={NO_ACTIVITY}>No activity</SelectItem>
                {activities.map((activity) => (
                  <SelectItem key={activity.id} value={activity.id}>
                    {activity.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p
              id="activity-error"
              role={fieldState.error ? "alert" : undefined}
              className="min-h-5 text-sm text-destructive"
            >
              {fieldState.error?.message}
            </p>
          </>
        )}
      />
    </div>
  );
}
