import type { ActivityFormProps } from "./model/useActivityForm";
import * as Form from "./ui/ActivityFormLayout";

export type { FormValues } from "./model/activityFormSchema";

export function ActivityForm({ onSubmit, activity }: ActivityFormProps) {
  return (
    <Form.Root onSubmit={onSubmit} activity={activity}>
      <Form.Header />
      <Form.Fields>
        <Form.Name />
        <div className="grid gap-6 sm:grid-cols-2">
          <Form.IconField />
          <Form.PlannedTime />
        </div>
        <Form.Color />
        <Form.Description />
        <Form.Actions />
      </Form.Fields>
    </Form.Root>
  );
}
