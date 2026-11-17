import { useEffect, useLayoutEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useController, useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { mockActivities } from "@ren/entities/Activity";
import {
  updateActiveSession,
  type ActiveSessionChanges,
  type Session,
} from "@ren/entities/Session";
import { useStartFocusSession } from "@ren/features/focus/startFocusSession";
import { useDebouncer } from "@ren/shared/hooks/useDebouncer";
import {
  createFullFocusFormSchema,
  formatSessionStart,
  type FullFocusFormInput,
  type FullFocusFormValues,
} from "./fullFocusFormSchema";

export function useFullFocusForm(session: Session | null) {
  const dispatch = useDispatch();
  const startFocusSession = useStartFocusSession();

  const activities =
    session?.activity &&
    !mockActivities.some(({ id }) => id === session.activity?.id)
      ? [...mockActivities, session.activity]
      : mockActivities;

  const form = useForm<FullFocusFormInput, unknown, FullFocusFormValues>({
    resolver: zodResolver(
      createFullFocusFormSchema(session, activities),
      undefined,
      { mode: "sync" },
    ),
    mode: "onChange",
    shouldFocusError: false,
    defaultValues: {
      activityId: session?.activity?.id ?? "",
      title: session?.title ?? "",
      description: session?.description ?? "",
      ...(session ? formatSessionStart(session.startedAt) : {}),
    },
  });
  const {
    subscribe,
    register,
    control,
    formState: { errors, isSubmitting },
  } = form;

  const activity = useController({ name: "activityId", control });

  const handleSubmit = form.handleSubmit((values) => {
    if (!session) {
      startFocusSession(values);
      return;
    }

    const changes: ActiveSessionChanges = {};
    if (values.activity?.id !== session.activity?.id)
      changes.activity = values.activity;
    if (values.title !== session.title) changes.title = values.title;
    if (values.description !== (session.description ?? ""))
      changes.description = values.description;
    if (
      values.startedAt !== undefined &&
      values.startedAt !== session.startedAt
    )
      changes.startedAt = values.startedAt;

    if (Object.keys(changes).length > 0) {
      dispatch(updateActiveSession({ id: session.id, changes }));
    }
  });

  const { schedule, flush } = useDebouncer(() => void handleSubmit(), 500);

  const isEditing = session !== null;
  useEffect(() => {
    if (!isEditing) return;

    return subscribe({
      formState: { values: true },
      callback: ({ name }) => {
        if (name) schedule();
      },
    });
  }, [isEditing, schedule, subscribe]);

  // Submit pending edits for this session before its form is replaced.
  useLayoutEffect(() => flush, [flush]);

  return {
    handleSubmit,
    register,
    errors,
    isSubmitting,
    activity: {
      activities,
      name: activity.field.name,
      value: activity.field.value,
      onValueChange: activity.field.onChange,
      onBlur: activity.field.onBlur,
      inputRef: activity.field.ref,
      error: activity.fieldState.error?.message,
    },
  };
}
