import type { Session } from "@/entities/Session";
import { StartActiveButton } from "@/features/focus/startFocusSession";
import { useFullFocusForm } from "../model/useFullFocusForm";
import * as Form from "./FullFocusFormParts";

type FullFocusFormProps = {
  session: Session | null;
  className?: string;
};

export function FullFocusForm({ session, className }: FullFocusFormProps) {
  const form = useFullFocusForm(session);
  if (!form) return null;

  const { handleSubmit, fields, errors, activity, isSubmitting } = form;

  return (
    <Form.Root onSubmit={handleSubmit} className={className}>
      <Form.Activity {...activity} />
      <Form.Title input={fields.title} />
      <Form.Description input={fields.description} />
      {session ? (
        <Form.StartFields
          date={fields.startDate}
          time={fields.startTime}
          dateError={errors.startDate?.message}
          timeError={errors.startTime?.message}
        />
      ) : (
        <StartActiveButton disabled={isSubmitting} />
      )}
    </Form.Root>
  );
}
