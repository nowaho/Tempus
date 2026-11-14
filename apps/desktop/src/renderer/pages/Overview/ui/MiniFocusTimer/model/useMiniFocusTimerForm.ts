import { useForm } from "react-hook-form";
import {
  miniFocusTimerFormSchema,
  type MiniFocusTimerFormValues,
} from "./miniFocusTimerFormSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useStartFocusSession } from "@ren/features/focus/startFocusSession";

import { mockActivities } from "@ren/entities/Activity/api/mocksActivity";

export function useMiniFocusTimerForm() {
  const startFocusSession = useStartFocusSession();

  const form = useForm<MiniFocusTimerFormValues>({
    resolver: zodResolver(miniFocusTimerFormSchema),
    defaultValues: { activityId: "", title: "", description: "" },
  });

  const handleSubmit = form.handleSubmit((data) => {
    const selectedActivity = mockActivities.find(
      (activity) => activity.id === data.activityId,
    );
    if (data.activityId && !selectedActivity) return;

    startFocusSession({
      activity: selectedActivity,
      title: data.title,
      description: data.description,
    });
    form.reset();
  });

  return { form, handleSubmit, activitiesList: mockActivities };
}
