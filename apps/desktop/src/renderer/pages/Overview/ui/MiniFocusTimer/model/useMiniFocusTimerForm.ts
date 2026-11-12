import { useAppDispatch } from "@ren/app/hooks.ts";
import { useForm } from "react-hook-form";
import {
  miniFocusTimerFormSchema,
  type MiniFocusTimerFormValues,
} from "./miniFocusTimerFormSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { startSession } from "@ren/entities/Session";

import { mockActivities } from "@ren/entities/Activity/api/mocksActivity";

export function useMiniFocusTimerForm() {
  const dispatch = useAppDispatch();

  const form = useForm<MiniFocusTimerFormValues>({
    resolver: zodResolver(miniFocusTimerFormSchema),
    defaultValues: { activityId: "", title: "", description: "" },
  });

  const handleSubmit = form.handleSubmit((data) => {
    const selectedActivity = mockActivities.find(
      (activity) => activity.id === data.activityId,
    );
    if (data.activityId && !selectedActivity) return;

    dispatch(
      startSession({
        id: crypto.randomUUID(),
        activity: selectedActivity ?? null,
        title: data.title || "Untitled session",
        description: data.description || undefined,
        pausedDuration: 0,
        startedAt: Date.now(),
        pausedAt: null,
        endedAt: null,
      }),
    );
    form.reset();
  });

  return { form, handleSubmit, activitiesList: mockActivities };
}
