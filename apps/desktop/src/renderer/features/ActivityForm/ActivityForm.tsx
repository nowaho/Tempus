import { useId } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ICONS } from "@ren/shared/model/icons";
import { Icon } from "@ren/shared/ui/self/Icon";
import { Textarea } from "@ren/shared/ui/shadcn/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@ren/shared/ui/shadcn/select";

const activityFormSchema = z.object({
  name: z.string().trim().min(3, "Enter a name with at least 3 characters."),
  icon: z.enum(Object.keys(ICONS) as [keyof typeof ICONS, ...(keyof typeof ICONS)[]]),
  color: z.string().regex(/^#[0-9a-f]{6}$/i, "Choose a color."),
  description: z.string().trim().min(3, "Enter a description with at least 3 characters."),
  plannedMinutes: z.number({ error: "Enter your planned time in minutes." }).int("Use whole minutes.").min(1, "Plan at least 1 minute."),
});

export type FormValues = z.infer<typeof activityFormSchema>;

const colors = [
  { value: "#3B82F6", name: "Blue" },
  { value: "#22C55E", name: "Green" },
  { value: "#EF4444", name: "Red" },
  { value: "#A855F7", name: "Purple" },
  { value: "#EAB308", name: "Yellow" },
  { value: "#EC4899", name: "Pink" },
];

const fieldClass = "h-11 w-full rounded-xl border border-input bg-black/20 px-3 text-sm text-foreground outline-none transition focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 placeholder:text-muted-foreground aria-invalid:border-destructive";

interface ActivityFormProps {
  onSubmit?: (data: FormValues) => void | Promise<void>;
}

export function ActivityForm({ onSubmit }: ActivityFormProps) {
  const id = useId();
  const form = useForm<FormValues>({
    resolver: zodResolver(activityFormSchema),
    defaultValues: {
      name: "",
      icon: "Lightning",
      color: "#3B82F6",
      description: "",
      plannedMinutes: 60,
    },
  });
  const { errors, isSubmitting } = form.formState;
  const handleSubmit = form.handleSubmit(async (data) => {
    if (onSubmit) await onSubmit(data);
    else console.log(data);
  });
  const error = (field: keyof FormValues) => errors[field] && (
    <p id={`${id}-${field}-error`} role="alert" className="text-xs text-destructive">
      {errors[field]?.message}
    </p>
  );

  return (
    <form onSubmit={handleSubmit} noValidate aria-labelledby={`${id}-title`}
      className="w-full max-w-xl rounded-3xl border border-border bg-background p-6 text-foreground shadow-xl sm:p-8">
      <header className="mb-7 space-y-2">
        <h2 id={`${id}-title`} className="text-2xl font-bold">Create activity</h2>
        <p className="text-sm text-muted-foreground">Make time for what matters. Give your activity a name and a goal.</p>
      </header>

      <fieldset disabled={isSubmitting} className="min-w-0 space-y-6 disabled:opacity-60">
        <div className="space-y-2">
          <label htmlFor={`${id}-name`} className="text-sm font-medium">Activity name</label>
          <input id={`${id}-name`} placeholder="e.g. Programming" className={fieldClass}
            aria-invalid={!!errors.name} aria-describedby={`${id}-name-error`} {...form.register("name")} />
          {error("name")}
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor={`${id}-icon`} className="text-sm font-medium">Icon</label>
            <Controller control={form.control} name="icon" render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange} disabled={isSubmitting}>
                <SelectTrigger id={`${id}-icon`} ref={field.ref} onBlur={field.onBlur}
                  className={`${fieldClass} h-11!`} aria-invalid={!!errors.icon} aria-describedby={`${id}-icon-error`}>
                  <SelectValue placeholder="Choose an icon" />
                </SelectTrigger>
                <SelectContent position="popper">
                  {(Object.keys(ICONS) as (keyof typeof ICONS)[]).map((icon) => (
                    <SelectItem key={icon} value={icon}>
                      <Icon name={icon} width={18} />{icon}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )} />
            {error("icon")}
          </div>
          <div className="space-y-2">
            <label htmlFor={`${id}-minutes`} className="text-sm font-medium">Planned time <span className="text-muted-foreground">(minutes)</span></label>
            <input id={`${id}-minutes`} type="number" min={1} step={1} className={fieldClass}
              aria-invalid={!!errors.plannedMinutes} aria-describedby={`${id}-plannedMinutes-error`}
              {...form.register("plannedMinutes", { valueAsNumber: true })} />
            {error("plannedMinutes")}
          </div>
        </div>

        <fieldset className="space-y-3">
          <legend className="text-sm font-medium">Activity color</legend>
          <div className="flex flex-wrap gap-3">
            {colors.map((color) => (
              <label key={color.value} className="relative flex cursor-pointer items-center justify-center">
                <input type="radio" value={color.value} {...form.register("color")}
                  aria-label={color.name} className="peer sr-only" />
                <span style={{ backgroundColor: color.value }}
                  className="size-9 rounded-full border-4 border-background ring-2 ring-transparent transition peer-checked:ring-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ring" />
              </label>
            ))}
          </div>
          {error("color")}
        </fieldset>

        <div className="space-y-2">
          <label htmlFor={`${id}-description`} className="text-sm font-medium">Description</label>
          <Textarea id={`${id}-description`} placeholder="What would you like to focus on?"
            className="min-h-28 resize-y rounded-xl bg-black/20" aria-invalid={!!errors.description}
            aria-describedby={`${id}-description-error`} {...form.register("description")} />
          {error("description")}
        </div>

        <footer className="flex flex-wrap items-center justify-end gap-3 border-t border-border pt-5">
          <button type="button" onClick={() => form.reset()}
            className="rounded-xl px-5 py-3 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2">
            Reset
          </button>
          <button type="submit"
            className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-wait">
            {isSubmitting ? "Creating…" : "Create activity"}
          </button>
        </footer>
      </fieldset>
    </form>
  );
}
