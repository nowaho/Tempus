import { useMiniFocusTimerForm } from "./model/useMiniFocusTimerForm";
import { ActivitySelectInput } from "./ui/ActivitySelectInput";
import { SessionTitleInput } from "./ui/SessionTitleInput";
import { Icon } from "@ren/shared/ui/self";
import { Button } from "@ren/shared/ui/shadcn/button";
import { Textarea } from "@ren/shared/ui/shadcn/textarea";

export function MiniFocusTimerForm() {
  const { form, handleSubmit, activitiesList } = useMiniFocusTimerForm();

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-[300px] flex-col gap-4 self-stretch rounded-3xl border border-[#333] p-5"
    >
      <ActivitySelectInput
        className="flex w-full flex-col gap-1.5"
        control={form.control}
        activities={activitiesList}
      />
      <SessionTitleInput
        className="flex w-full flex-col gap-1.5"
        error={form.formState.errors.title?.message}
        {...form.register("title")}
      />
      <div className="flex flex-col gap-1.5">
        <label htmlFor="mini-focus-description">Description *</label>
        <Textarea
          id="mini-focus-description"
          rows={1}
          className="h-9 min-h-9 max-h-[100px] resize-y rounded-xl bg-[#1c1c1e] py-1"
          {...form.register("description")}
        />
      </div>
      <Button className="mt-auto w-full gap-3 font-bold" type="submit" size="md">
        <Icon name="PlusIcon" /> <span>Start focus</span>
      </Button>
    </form>
  );
}
