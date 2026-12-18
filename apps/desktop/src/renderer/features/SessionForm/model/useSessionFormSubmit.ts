import { useCallback } from "react";
import type { UpdateSessionDto } from "shared/types";
import { type Session, useSessionUpdate } from "@/entities/Session";
import { useStartFocusSession } from "@/features/focus/startFocusSession";
import type { SessionFormValues } from "./sessionFormSchema";

export function useSessionFormSubmit(
  session: Session | null,
  onSaved?: () => void,
) {
  const updateSession = useSessionUpdate();
  const startFocusSession = useStartFocusSession();

  return useCallback(
    async (values: SessionFormValues) => {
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
      if (values.endedAt !== undefined && values.endedAt !== session.endedAt) {
        changes.endedAt = values.endedAt;
      }

      if (Object.keys(changes).length > 0) {
        await updateSession.mutateAsync({ id: session.id, data: changes });
      }
      onSaved?.();
    },
    [session, startFocusSession, updateSession, onSaved],
  );
}
