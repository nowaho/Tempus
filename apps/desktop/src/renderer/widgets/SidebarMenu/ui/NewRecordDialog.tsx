import { Controller } from "react-hook-form";
import { SessionFormParts as SessionFields } from "@/features/SessionForm";
import { formatMinutes, parseLocalDateTime } from "@/shared/lib/utils/datetime";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  FieldGroup,
} from "@/shared/ui";
import type { useNewRecord } from "../model/useNewRecord";

type NewRecordDialogProps = ReturnType<typeof useNewRecord>;

export function NewRecordDialog({
  open,
  onOpenChange,
  form,
  activities,
  handleSubmit,
  isSubmitting,
}: NewRecordDialogProps) {
  const {
    register,
    control,
    watch,
    formState: { errors },
  } = form;

  const [startDate, startTime, endDate, endTime] = watch([
    "startDate",
    "startTime",
    "endDate",
    "endTime",
  ]);

  const startedAt = parseLocalDateTime(startDate, startTime);
  const endedAt = parseLocalDateTime(endDate, endTime);
  const durationMinutes =
    Number.isFinite(startedAt) && Number.isFinite(endedAt) && endedAt > startedAt
      ? Math.round((endedAt - startedAt) / 60_000)
      : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-0 p-0">
        <form onSubmit={handleSubmit} className="flex w-full flex-col gap-4 p-6">
          <div className="flex flex-col gap-1">
            <DialogTitle className="text-xl">New record</DialogTitle>
            <DialogDescription>
              Add a completed focus session to your history.
            </DialogDescription>
          </div>

          <FieldGroup className="gap-4">
            <Controller
              name="activityId"
              control={control}
              render={({ field, fieldState }) => (
                <SessionFields.Activity
                  activities={activities}
                  name={field.name}
                  value={field.value ?? ""}
                  onValueChange={field.onChange}
                  onBlur={field.onBlur}
                  inputRef={field.ref}
                  error={fieldState.error?.message}
                />
              )}
            />

            <SessionFields.Title input={register("title")} />
            <SessionFields.Description input={register("description")} />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <SessionFields.DateTimeField
                label="Start date"
                type="date"
                input={register("startDate")}
                error={errors.startDate?.message}
              />
              <SessionFields.DateTimeField
                label="Start time"
                type="time"
                input={register("startTime")}
                error={errors.startTime?.message}
              />
              <SessionFields.DateTimeField
                label="End date"
                type="date"
                input={register("endDate")}
                error={errors.endDate?.message}
              />
              <SessionFields.DateTimeField
                label="End time"
                type="time"
                input={register("endTime")}
                error={errors.endTime?.message}
              />
            </div>

            <p className="text-sm text-muted-foreground">
              Duration:{" "}
              {durationMinutes === null ? "—" : formatMinutes(durationMinutes)}
            </p>
          </FieldGroup>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="timer"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" variant="timer" disabled={isSubmitting}>
              {isSubmitting ? "Creating…" : "Create record"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
