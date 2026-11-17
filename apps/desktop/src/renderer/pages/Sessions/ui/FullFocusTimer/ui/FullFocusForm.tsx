import type { Session } from "@ren/entities/Session";
import { useFullFocusForm } from "../model/useFullFocusForm";
import * as Form from "./FullFocusFormParts";

export function FullFocusForm({ session }: { session: Session | null }) {
  const { handleSubmit, register, errors, activity, isSubmitting } =
    useFullFocusForm(session);

  return (
    <Form.Root onSubmit={handleSubmit}>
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
        <Form.StartButton disabled={isSubmitting} />
      )}
    </Form.Root>
  );
}
