import { z } from "zod";

export const miniFocusTimerFormSchema = z.object({
  activityId: z.string().min(1, "Select an activity"),
  description: z.string().optional(),
});

export type MiniFocusTimerFormValues = z.infer<typeof miniFocusTimerFormSchema>;
