import { useAppDispatch } from "@ren/app/hooks.ts";
import { useForm } from "react-hook-form";
import {
  FocusSessionFormSchema,
  type FormValues,
} from "@ren/features/focusTimer/focusSessionForm.tsx";
import { zodResolver } from "@hookform/resolvers/zod";
import { startSession } from "@ren/features/focusTimer";

import { mockActivities } from "@ren/entities/Activity/api/mocksActivity";

export function useFocusSessionForm() {
  const dispatch = useAppDispatch();

  const form = useForm<FormValues>({
    resolver: zodResolver(FocusSessionFormSchema),
    defaultValues: { activityId: "", description: "" },
  });

  const handleSubmit = form.handleSubmit((data) => {
    const selectedActivity = mockActivities.find(
      (activity) => activity.id === data.activityId,
    );
    if (!selectedActivity) return;

    dispatch(
      startSession({
        id: crypto.randomUUID(),
        activity: selectedActivity,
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
