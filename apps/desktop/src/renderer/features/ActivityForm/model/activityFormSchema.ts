import { z } from "zod";
import { ICONS } from "@ren/shared/model/icons";

export const activityFormSchema = z.object({
  name: z.string().trim().min(3, "Enter a name with at least 3 characters."),
  icon: z.enum(
    Object.keys(ICONS) as [keyof typeof ICONS, ...(keyof typeof ICONS)[]],
  ),
  color: z.string().regex(/^#[0-9a-f]{6}$/i, "Choose a color."),
  description: z
    .string()
    .trim()
    .min(3, "Enter a description with at least 3 characters."),
  plannedMinutes: z
    .number({ error: "Enter your planned time in minutes." })
    .int("Use whole minutes.")
    .min(1, "Plan at least 1 minute."),
});

export type FormValues = z.infer<typeof activityFormSchema>;
