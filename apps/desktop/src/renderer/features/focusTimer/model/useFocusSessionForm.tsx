import { useAppDispatch } from "@ren/app/hooks.ts";
import { useForm } from "react-hook-form";
import {
  FocusSessionFormSchema,
  type FormValues,
} from "@ren/features/focusTimer/focusSessionForm.tsx";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Activity } from "@ren/entities/Activity/types.ts";
import { startSession } from "@ren/features/focusTimer";

const mockActivities: Activity[] = [
  { id: '1', name: 'Programming', icon: 'Lightning', createdAt: '', updatedAt: '' },
  { id: '2', name: 'Reading', icon: 'Activities', createdAt: '', updatedAt: '' },
  { id: '3', name: 'Exercise', icon: 'fire', createdAt: '', updatedAt: '' },
]

export function useFocusSessionForm() {
  const dispatch = useAppDispatch()

  const form = useForm<FormValues>({
    resolver: zodResolver(FocusSessionFormSchema),
    defaultValues: { activityId: "", description: "" },
  })

  const handleSubmit = form.handleSubmit((data) => {
    const selectedActivity = mockActivities.find(activity => activity.id === data.activityId)
    if (!selectedActivity) return

    dispatch(startSession({
      id: crypto.randomUUID(),
      activity: selectedActivity,
      description: data.description || undefined,
      pausedDuration: 0,
      startedAt: new Date(),
      pausedAt: null,
      endedAt: null,
    }))
    form.reset()
  })

  return { form, handleSubmit, activitiesList: mockActivities }
}