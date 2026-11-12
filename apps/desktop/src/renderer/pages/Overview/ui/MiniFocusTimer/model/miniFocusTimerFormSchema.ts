import { z } from "zod";

export const miniFocusTimerFormSchema = z.object({
  activityId: z.string().optional(),
  title: z.string().trim().optional(),
  description: z.string().trim().optional(),
});

export type MiniFocusTimerFormValues = z.infer<typeof miniFocusTimerFormSchema>;
