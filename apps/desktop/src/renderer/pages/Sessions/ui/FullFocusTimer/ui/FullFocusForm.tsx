import type { Session } from "@/entities/Session";
import { useFullFocusForm } from "../model/useFullFocusForm";
import * as Form from "./FullFocusFormParts";
import { StartActiveButton } from "@/features/focus/startFocusSession";

type FullFocusFormProps = {
  session: Session | null
  className?: string
}
export function FullFocusForm({ session, className }: FullFocusFormProps ) {
  const { handleSubmit, register, errors, activity, isSubmitting } =
    useFullFocusForm(session);

  return (
    <Form.Root onSubmit={handleSubmit} className={className}>
      <Form.Activity {...activity} />
      <Form.Title input={register("title")} />
      <Form.Description input={register("description")} />
      {session ? (
        <Form.StartFields
          date={register("startDate")}
          time={register("startTime")}
          dateError={errors.startDate?.message}
          timeError={errors.startTime?.message}
        />
      ) : (
        <StartActiveButton disabled={isSubmitting}/>
      )}
    </Form.Root>
  );
}
