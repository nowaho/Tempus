import { useCallback } from "react";
import { useDispatch } from "react-redux";
import {
  updateActiveSession,
  type ActiveSessionChanges,
  type Session,
} from "@/entities/Session";
import { useStartFocusSession } from "@/features/focus/startFocusSession";
import type { FullFocusFormValues } from "./fullFocusFormSchema";

export function useFullFocusFormSubmit(session: Session | null) {
  const dispatch = useDispatch();
  const startFocusSession = useStartFocusSession();

  return useCallback(
    (values: FullFocusFormValues) => {
      if (!session) {
        startFocusSession(values);
        return;
      }

      const changes: ActiveSessionChanges = {};
      if (values.activity?.id !== session.activity?.id) {
        changes.activity = values.activity;
      }
      if (values.title !== session.title) {
        changes.title = values.title;
      }
      if (values.description !== (session.description ?? "")) {
        changes.description = values.description;
      }
      if (
        values.startedAt !== undefined &&
        values.startedAt !== session.startedAt
      ) {
        changes.startedAt = values.startedAt;
      }

      if (Object.keys(changes).length > 0) {
        dispatch(updateActiveSession({ id: session.id, changes }));
      }
    },
    [dispatch, session, startFocusSession],
  );
}
