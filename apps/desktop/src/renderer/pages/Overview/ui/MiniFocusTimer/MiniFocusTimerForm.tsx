import { useId } from "react";
import { Controller } from "react-hook-form";
import { ActivitySelectInput } from "@ren/features/ActivitySelectInput";
import { useMiniFocusTimerForm } from "./model/useMiniFocusTimerForm";
import { Icon } from "@ren/shared/ui/self";
import { Button } from "@ren/shared/ui/shadcn/button";
import { Input } from "@ren/shared/ui/shadcn/input";
import { Textarea } from "@ren/shared/ui/shadcn/textarea";

export function MiniFocusTimerForm() {
  const { form, handleSubmit, activitiesList } = useMiniFocusTimerForm();
  const titleId = useId();
  const titleErrorId = `${titleId}-error`;
  const titleError = form.formState.errors.title?.message;

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-[300px] flex-col gap-4 self-stretch rounded-3xl border border-[#333] p-5"
    >
      <Controller
        name="activityId"
        control={form.control}
        render={({ field, fieldState }) => (
          <ActivitySelectInput
            className="flex w-full flex-col gap-1.5"
            label="Activity *"
            activities={activitiesList}
            name={field.name}
            value={field.value ?? ""}
            onValueChange={field.onChange}
            onBlur={field.onBlur}
            inputRef={field.ref}
            error={fieldState.error?.message}
          />
        )}
      />
      <div className="flex w-full flex-col gap-1.5">
        <label htmlFor={titleId}>Title *</label>
        <Input
          id={titleId}
          type="text"
          placeholder="What will you focus on?"
          aria-invalid={!!titleError}
          aria-describedby={titleError ? titleErrorId : undefined}
          className="rounded-xl bg-[#1c1c1e]"
          {...form.register("title")}
        />
        {titleError && (
          <p id={titleErrorId} role="alert" className="text-sm text-destructive">
            {titleError}
          </p>
        )}
      </div>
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
