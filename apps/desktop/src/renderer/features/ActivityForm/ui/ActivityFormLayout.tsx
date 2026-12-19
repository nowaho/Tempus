import type { ReactNode } from "react";
import { ICONS } from "@/shared/model/icons";
import {
  Button,
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerContent,
  ColorPickerControl,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSwatchPreview,
  ColorPickerTrigger,
  ColorPickerView,
  Icon,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "@/shared/ui";

import { Controller } from "react-hook-form";
import type { FormValues } from "../model/activityFormSchema";
import {
  ActivityFormContext,
  useActivityFormContext,
} from "../model/useActivityFormContext";
import {
  useActivityForm,
  type ActivityFormProps,
} from "../model/useActivityForm";

const fieldClass =
  "h-11 w-full rounded-xl border border-input bg-[var(--field-background)] px-3 text-sm text-foreground outline-none transition focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 placeholder:text-muted-foreground aria-invalid:border-destructive";

export function Root({
  children,
  onSubmit,
  activity,
}: ActivityFormProps & { children: ReactNode }) {
  const context = useActivityForm({ onSubmit, activity });
  return (
    <ActivityFormContext.Provider value={context}>
      <form
        onSubmit={context.handleSubmit}
        noValidate
        aria-labelledby={`${context.id}-title`}
        className="w-full max-w-xl rounded-3xl border border-border bg-background p-6 text-foreground shadow-xl sm:p-8"
      >
        {children}
      </form>
    </ActivityFormContext.Provider>
  );
}

export function Fields({ children }: { children: ReactNode }) {
  const { isSubmitting } = useActivityFormContext();
  return (
    <fieldset
      disabled={isSubmitting}
      className="min-w-0 space-y-6 disabled:opacity-60"
    >
      {children}
    </fieldset>
  );
}

function FieldError({ name }: { name: keyof FormValues }) {
  const { id, errors } = useActivityFormContext();
  if (!errors[name]) return null;
  return (
    <p
      id={`${id}-${name}-error`}
      role="alert"
      className="text-xs text-destructive"
    >
      {errors[name]?.message}
    </p>
  );
}

export function Header() {
  const { id, isEdit } = useActivityFormContext();
  return (
    <header className="mb-7 space-y-2">
      <h2 id={`${id}-title`} className="text-2xl font-bold">
        {isEdit ? "Edit activity" : "Create activity"}
      </h2>
      <p className="text-sm text-muted-foreground">
        {isEdit
          ? "Update the details of your activity."
          : "Make time for what matters. Give your activity a name and a goal."}
      </p>
    </header>
  );
}

export function Name() {
  const { id, form, errors } = useActivityFormContext();
  return (
    <div className="space-y-2">
      <Label htmlFor={`${id}-name`} className="text-sm font-medium">
        Activity name
      </Label>
      <Input
        id={`${id}-name`}
        placeholder="e.g. Programming"
        className={fieldClass}
        aria-invalid={!!errors.name}
        aria-describedby={`${id}-name-error`}
        {...form.register("name")}
      />
      <FieldError name="name" />
    </div>
  );
}

export function IconField() {
  const { id, form, errors, isSubmitting } = useActivityFormContext();
  return (
    <div className="space-y-2">
      <Label htmlFor={`${id}-icon`} className="text-sm font-medium">
        Icon
      </Label>
      <Controller
        control={form.control}
        name="icon"
        render={({ field }) => (
          <Select
            value={field.value}
            onValueChange={field.onChange}
            disabled={isSubmitting}
          >
            <SelectTrigger
              id={`${id}-icon`}
              ref={field.ref}
              onBlur={field.onBlur}
              className={`${fieldClass} h-11!`}
              aria-invalid={!!errors.icon}
              aria-describedby={`${id}-icon-error`}
            >
              <SelectValue placeholder="Choose an icon" />
            </SelectTrigger>
            <SelectContent position="popper">
              {(Object.keys(ICONS) as (keyof typeof ICONS)[]).map((icon) => (
                <SelectItem key={icon} value={icon}>
                  <Icon name={icon} width={18} />
                  {icon}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
      <FieldError name="icon" />
    </div>
  );
}

export function PlannedTime() {
  const { id, form, errors } = useActivityFormContext();
  return (
    <div className="space-y-2">
      <Label htmlFor={`${id}-minutes`} className="text-sm font-medium">
        Planned time <span className="text-muted-foreground">(minutes)</span>
      </Label>
      <Input
        id={`${id}-minutes`}
        type="number"
        min={1}
        step={1}
        className={fieldClass}
        aria-invalid={!!errors.plannedMinutes}
        aria-describedby={`${id}-plannedMinutes-error`}
        {...form.register("plannedMinutes", { valueAsNumber: true })}
      />
      <FieldError name="plannedMinutes" />
    </div>
  );
}

export function Color() {
  const { id, form, errors, isSubmitting } = useActivityFormContext();
  return (
    <div className="space-y-2">
      <Label htmlFor={`${id}-color`} className="text-sm font-medium">
        Activity color
      </Label>
      <Controller
        control={form.control}
        name="color"
        render={({ field }) => {
          const colorValue = /^#[0-9a-f]{6}$/i.test(field.value)
            ? field.value
            : "#3B82F6";
          return (
            <ColorPicker
              value={colorValue}
              onValueChange={({ value }) =>
                field.onChange(value.toString("hex"))
              }
              onBlur={field.onBlur}
              format="hsla"
              disabled={isSubmitting}
              invalid={!!errors.color}
              className="w-full max-w-64"
            >
              <ColorPickerControl>
                <InputGroup className="h-11 rounded-xl">
                  <InputGroupAddon>
                    <ColorPickerTrigger className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <ColorPickerSwatchPreview className="size-6 rounded-md" />
                    </ColorPickerTrigger>
                  </InputGroupAddon>
                  <ColorPickerInput asChild>
                    <InputGroupInput
                      id={`${id}-color`}
                      ref={field.ref}
                      aria-label="Activity color"
                      aria-invalid={!!errors.color}
                      aria-describedby={
                        errors.color ? `${id}-color-error` : undefined
                      }
                      className="font-mono uppercase"
                    />
                  </ColorPickerInput>
                </InputGroup>
              </ColorPickerControl>
              <ColorPickerContent>
                <ColorPickerArea>
                  <ColorPickerAreaThumb />
                </ColorPickerArea>
                <ColorPickerView format="hsla">
                  <ColorPickerSlider channel="hue" />
                </ColorPickerView>
              </ColorPickerContent>
            </ColorPicker>
          );
        }}
      />
      <FieldError name="color" />
    </div>
  );
}

export function Description() {
  const { id, form, errors } = useActivityFormContext();
  return (
    <div className="space-y-2">
      <Label htmlFor={`${id}-description`} className="text-sm font-medium">
        Description
      </Label>
      <Textarea
        id={`${id}-description`}
        placeholder="What would you like to focus on?"
        className="min-h-28 resize-y rounded-xl bg-[var(--field-background)]"
        aria-invalid={!!errors.description}
        aria-describedby={`${id}-description-error`}
        {...form.register("description")}
      />
      <FieldError name="description" />
    </div>
  );
}

export function Actions() {
  const { form, isSubmitting, isEdit } = useActivityFormContext();
  return (
    <footer className="flex flex-wrap items-center justify-end gap-3 border-t border-border pt-5">
      <Button
        type="button"
        variant="ghost"
        onClick={() => form.reset()}
        className="rounded-xl px-5 py-3 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Reset
      </Button>
      <Button
        type="submit"
        variant="white"
        className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-wait"
      >
        {isSubmitting
          ? isEdit
            ? "Saving…"
            : "Creating…"
          : isEdit
            ? "Save changes"
            : "Create activity"}
      </Button>
    </footer>
  );
}
