import { useCallback } from "react";
import type { UpdateSessionDto } from "shared/types";
import { type Session, useSessionUpdate } from "@/entities/Session";
import { useStartFocusSession } from "@/features/focus/startFocusSession";
import type { FullFocusFormValues } from "./fullFocusFormSchema";

export function useFullFocusFormSubmit(session: Session | null) {
  const updateSession = useSessionUpdate();
  const startFocusSession = useStartFocusSession();

  return useCallback(
    (values: FullFocusFormValues) => {
      if (!session) {
        startFocusSession(values);
        return;
      }

      const changes: UpdateSessionDto = {};
      if (values.activity?.id !== session.activity?.id) {
        changes.activityId = values.activity?.id ?? null;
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
        updateSession.mutate({ id: session.id, data: changes });
      }
    },
    [session, startFocusSession, updateSession],
  );
}
