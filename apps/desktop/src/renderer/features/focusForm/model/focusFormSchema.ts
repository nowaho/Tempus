import { z } from "zod";

export const focusFormSchema = z.object({
  activityId: z.string().min(1, "Select an activity"),
  description: z.string().optional(),
});

export type FocusFormValues = z.infer<typeof focusFormSchema>;
