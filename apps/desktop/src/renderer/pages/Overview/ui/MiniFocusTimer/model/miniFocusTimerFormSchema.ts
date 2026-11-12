import { z } from "zod";

export const miniFocusTimerFormSchema = z.object({
  activityId: z.string().optional(),
  description: z.string().optional(),
});

export type MiniFocusTimerFormValues = z.infer<typeof miniFocusTimerFormSchema>;
