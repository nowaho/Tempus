import { useCallback, useLayoutEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useController, useForm } from "react-hook-form";
import { useActivities } from "@/entities/Activity";
import type { Session } from "@/entities/Session";
import { useDebouncer } from "@/shared/lib/hooks/useDebouncer";
import { formatSessionStart } from "@/shared/lib/utils/datetime";
import {
  createSessionFormSchema,
  type SessionFormInput,
  type SessionFormValues,
} from "./sessionFormSchema";
import { useSessionFormSubmit } from "./useSessionFormSubmit";

type UseSessionFormOptions = {
  autoSave?: boolean;
  onSaved?: () => void;
};

export function useSessionForm(
  session: Session | null,
  { autoSave = true, onSaved }: UseSessionFormOptions = {},
) {
  const submitForm = useSessionFormSubmit(session, onSaved);
  const { data } = useActivities();
  const activities = data?.items ?? [];
  const end = session?.endedAt != null
    ? formatSessionStart(session.endedAt)
    : null;

  const form = useForm<SessionFormInput, unknown, SessionFormValues>({
    resolver: zodResolver(
      createSessionFormSchema(session, activities),
      undefined,
      { mode: "sync" },
    ),
    mode: "onChange",
    shouldFocusError: false,
    defaultValues: {
      activityId: session?.activity?.id ?? "",
      title: session?.title ?? "",
      description: session?.description ?? "",
      ...(session
        ? {
            ...formatSessionStart(session.startedAt),
            ...(end ? { endDate: end.startDate, endTime: end.startTime } : {}),
          }
        : {}),
    },
  });

  const {
    register,
    control,
    formState: { errors, isSubmitting },
  } = form;

  const handleSubmit = form.handleSubmit(submitForm);
  const { schedule, flush } = useDebouncer(() => void handleSubmit(), 500);

  const isEditing = session !== null;
  const handleFieldChange = useCallback(() => {
    if (autoSave && isEditing) {
      schedule();
    }
  }, [autoSave, isEditing, schedule]);

  // Submit pending edits for this session before its form is replaced.
  useLayoutEffect(() => flush, [flush]);

  const activity = useController({ name: "activityId", control });

  if (!data) return null;

  return {
    handleSubmit,
    isSubmitting,
    errors,
    fields: {
      title: register("title", { onChange: handleFieldChange }),
      description: register("description", { onChange: handleFieldChange }),
      startDate: register("startDate", { onChange: handleFieldChange }),
      startTime: register("startTime", { onChange: handleFieldChange }),
      endDate: register("endDate", { onChange: handleFieldChange }),
      endTime: register("endTime", { onChange: handleFieldChange }),
    },
    activity: {
      activities,
      name: activity.field.name,
      value: activity.field.value,
      onValueChange: (value: string) => {
        activity.field.onChange(value);
        handleFieldChange();
      },
      onBlur: activity.field.onBlur,
      inputRef: activity.field.ref,
      error: activity.fieldState.error?.message,
    },
  };
}
