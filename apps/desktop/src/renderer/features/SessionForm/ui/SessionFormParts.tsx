import { useId, type ComponentProps, type ReactNode } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { ActivitySelectInput } from "@/entities/Activity";
import { cn } from "@/shared/lib/utils";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
  Textarea,
} from "@/shared/ui";

export function Root({
  children,
  footer,
  onSubmit,
  className,
}: Pick<ComponentProps<"form">, "children" | "onSubmit" | "className"> & {
  footer?: ReactNode;
}) {
  const headingId = useId();

  return (
    <form
      aria-labelledby={headingId}
      onSubmit={onSubmit}
      className={cn(
        "flex w-full min-w-0 flex-col gap-4 rounded-3xl border border-border p-5 lg:max-w-[300px]",
        className,
      )}
    >
      <h2 id={headingId} className="text-lg font-semibold">
        Session details
      </h2>
      <FieldGroup className="gap-4">{children}</FieldGroup>
      {footer != null && (
        <footer className="flex items-center justify-end gap-2 pt-2">
          {footer}
        </footer>
      )}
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
    <Field className="gap-1.5">
      <FieldLabel htmlFor={id}>Title</FieldLabel>
      <Input id={id} placeholder="What will you focus on?" {...input} />
    </Field>
  );
}

export function Description({
  input,
}: {
  input: UseFormRegisterReturn<"description">;
}) {
  const id = useId();

  return (
    <Field className="gap-1.5">
      <FieldLabel htmlFor={id}>Description</FieldLabel>
      <Textarea
        id={id}
        rows={3}
        placeholder="Add more details about this session"
        {...input}
        className="max-h-[150px]"
      />
    </Field>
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
      <DateTimeField
        label="Start date"
        type="date"
        input={date}
        error={dateError}
      />
      <DateTimeField
        label="Start time"
        type="time"
        input={time}
        error={timeError}
      />
    </div>
  );
}

export function EndFields({
  date,
  time,
  dateError,
  timeError,
}: {
  date: UseFormRegisterReturn<"endDate">;
  time: UseFormRegisterReturn<"endTime">;
  dateError?: string;
  timeError?: string;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <DateTimeField
        label="End date"
        type="date"
        input={date}
        error={dateError}
      />
      <DateTimeField
        label="End time"
        type="time"
        input={time}
        error={timeError}
      />
    </div>
  );
}

export interface DateTimeFieldProps {
  label: string;
  type: "date" | "time";
  input: UseFormRegisterReturn;
  error?: string;
}

export function DateTimeField({
  label,
  type,
  input,
  error,
}: DateTimeFieldProps) {
  const id = useId();
  const hasError = Boolean(error);

  return (
    <Field className="gap-1.5" data-invalid={hasError || undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input id={id} type={type} aria-invalid={hasError} {...input} />
      {error && <FieldError className="text-xs">{error}</FieldError>}
    </Field>
  );
}
