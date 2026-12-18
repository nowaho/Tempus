import type { Session } from "@/entities/Session";
import { StartActiveButton } from "@/features/focus/startFocusSession";
import { Button } from "@/shared/ui";
import { useSessionForm } from "../model/useSessionForm";
import * as Form from "./SessionFormParts";

type SessionFormProps = {
  session: Session | null;
  className?: string;
  autoSave?: boolean;
  submitLabel?: string;
  onCancel?: () => void;
  onSaved?: () => void;
};

export function SessionForm({
  session,
  className,
  autoSave = true,
  submitLabel = "Save",
  onCancel,
  onSaved,
}: SessionFormProps) {
  const form = useSessionForm(session, { autoSave, onSaved });
  if (!form) return null;

  const { handleSubmit, fields, errors, activity, isSubmitting } = form;
  const isFinished = session !== null && session.endedAt !== null;

  return (
    <Form.Root
      onSubmit={handleSubmit}
      className={className}
      footer={
        !autoSave ? (
          <>
            {onCancel && (
              <Button
                type="button"
                variant="ghost"
                onClick={onCancel}
                disabled={isSubmitting}
                className="rounded-xl px-5 py-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                Cancel
              </Button>
            )}
            <Button
              type="submit"
              variant="white"
              disabled={isSubmitting}
              className="rounded-xl px-5 py-3 text-sm font-semibold disabled:cursor-wait"
            >
              {isSubmitting ? "Saving..." : submitLabel}
            </Button>
          </>
        ) : undefined
      }
    >
      <Form.Activity {...activity} />
      <Form.Title input={fields.title} />
      <Form.Description input={fields.description} />
      {session ? (
        <>
          <Form.StartFields
            date={fields.startDate}
            time={fields.startTime}
            dateError={errors.startDate?.message}
            timeError={errors.startTime?.message}
          />
          {isFinished && (
            <Form.EndFields
              date={fields.endDate}
              time={fields.endTime}
              dateError={errors.endDate?.message}
              timeError={errors.endTime?.message}
            />
          )}
        </>
      ) : (
        <StartActiveButton disabled={isSubmitting} />
      )}
    </Form.Root>
  );
}
