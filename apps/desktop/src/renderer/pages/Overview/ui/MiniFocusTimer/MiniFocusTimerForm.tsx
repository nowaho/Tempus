import { useMiniFocusTimerForm } from "./model/useMiniFocusTimerForm";
import { ActivitySelectInput } from "./ui/ActivitySelectInput";
import { SessionTextInput } from "./ui/SessionTextInput";
import { Icon } from "@ren/shared/ui/self";
import { Button } from "@ren/shared/ui/shadcn/button";

export function MiniFocusTimerForm() {
  const { form, handleSubmit, activitiesList } = useMiniFocusTimerForm();

  return (
    <div className="h-full w-[300px] p-[20px] rounded-3xl border-[1px] border-[#333]">
      <form
        onSubmit={handleSubmit}
        className="flex h-full flex-col gap-4 w-full"
      >
        <ActivitySelectInput
          className="flex flex-col gap-1.5 w-full"
          control={form.control}
          activities={activitiesList}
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
