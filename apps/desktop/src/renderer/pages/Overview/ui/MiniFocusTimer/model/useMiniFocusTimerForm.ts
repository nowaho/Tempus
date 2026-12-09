import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useActivities } from "@/entities/Activity";
import { useStartFocusSession } from "@/features/focus/startFocusSession";
import {
  miniFocusTimerFormSchema,
  type MiniFocusTimerFormValues,
} from "./miniFocusTimerFormSchema";

export function useMiniFocusTimerForm() {
  const startFocusSession = useStartFocusSession();
  const { data } = useActivities(0);
  const activities = data?.items ?? [];

  console.log(data)

  const form = useForm<MiniFocusTimerFormValues>({
    resolver: zodResolver(miniFocusTimerFormSchema),
    defaultValues: { activityId: "", title: "", description: "" },
  });

  const handleSubmit = form.handleSubmit((values) => {
    const selectedActivity = values.activityId
      ? activities.find((activity) => activity.id === values.activityId)
      : null;
    if (values.activityId && !selectedActivity) return;

    startFocusSession({
      activity: selectedActivity,
      title: values.title,
      description: values.description,
    });
    form.reset();
  });

  return {
    form,
    handleSubmit,
    activitiesList: activities,
    isActivitiesReady: Boolean(data),
  };
}
