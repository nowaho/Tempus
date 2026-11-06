import { useFocusSessionForm } from "./model/useFocusSessionForm";
import { ActivitySelectInput, SessionTextInput } from "./ui";
import { Icon } from "@ren/shared/ui/self";
import { Button } from "@ren/shared/ui/shadcn/button";
import { z } from "zod";

export const FocusSessionFormSchema = z.object({
  activityId: z.string().min(1, "Select an activity"),
  description: z.string().optional(),
});

export type FormValues = z.infer<typeof FocusSessionFormSchema>;

export function FocusSessionForm() {
  const { form, handleSubmit, activitiesList } = useFocusSessionForm();

  return (
    <div className="w-[300px] p-[20px] rounded-3xl border-[1px] border-[#333]">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
        <ActivitySelectInput
          className="flex flex-col gap-1.5 w-full"
          form={form.control}
          ActivitiesList={activitiesList}
        />
        <SessionTextInput
          className="flex flex-col gap-1.5 w-full"
          {...form.register("description")}
        />

        <Button className="gap-3 font-bold w-full" type="submit" size="md">
          <Icon name="PlusIcon" /> <span>Start focus</span>
        </Button>
      </form>
    </div>
  );
}
