import { useId, type ComponentProps } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { ActivitySelectInput } from "@ren/features/ActivitySelectInput";
import { Button } from "@ren/shared/ui/shadcn/button";
import { Input } from "@ren/shared/ui/shadcn/input";
import { Label } from "@ren/shared/ui/shadcn/label";
import { Textarea } from "@ren/shared/ui/shadcn/textarea";

export function Root({
  children,
  onSubmit,
}: Pick<ComponentProps<"form">, "children" | "onSubmit">) {
  const headingId = useId();

  return (
    <form
      aria-labelledby={headingId}
      onSubmit={onSubmit}
      className="flex w-full min-w-0 flex-col gap-4 rounded-3xl border border-border p-5 lg:max-w-[300px]"
    >
      <h2 id={headingId} className="text-lg font-semibold">
        Session details
      </h2>
      {children}
    </form>
  );
}

export function Activity(
  props: Omit<
    ComponentProps<typeof ActivitySelectInput>,
    "label" | "className"
  >,
) {
  return (
    <ActivitySelectInput
      {...props}
      label="Activity"
      className="flex flex-col gap-1.5"
    />
  );
}

export function Title({ input }: { input: UseFormRegisterReturn<"title"> }) {
  const id = useId();

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>Title</Label>
      <Input id={id} placeholder="What will you focus on?" {...input} />
    </div>
  );
}

export function Description({
  input,
}: {
  input: UseFormRegisterReturn<"description">;
}) {
  const id = useId();

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>Description</Label>
      <Textarea id={id} rows={3} {...input} className="max-h-[150px]" />
    </div>
  );
}

export function StartButton({ disabled }: { disabled: boolean }) {
  return (
    <Button type="submit" size="md" disabled={disabled} className="w-full">
      Start session
    </Button>
  );
}

export function StartFields({
  date,
  time,
  dateError,
  timeError,
}: {
  date: UseFormRegisterReturn<"startDate">;
  time: UseFormRegisterReturn<"startTime">;
  dateError?: string;
  timeError?: string;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <StartField
        label="Start date"
        type="date"
        input={date}
        error={dateError}
      />
      <StartField
        label="Start time"
        type="time"
        input={time}
        error={timeError}
      />
    </div>
  );
}

interface StartFieldProps {
  label: string;
  type: "date" | "time";
  input: UseFormRegisterReturn;
  error?: string;
}

function StartField({ label, type, input, error }: StartFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...input}
      />
      {error && (
        <p id={errorId} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
