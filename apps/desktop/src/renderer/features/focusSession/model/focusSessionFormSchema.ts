import { z } from "zod";

export const focusSessionFormSchema = z.object({
  activityId: z.string().min(1, "Select an activity"),
  description: z.string().optional(),
});

export type FocusSessionFormValues = z.infer<typeof focusSessionFormSchema>;
