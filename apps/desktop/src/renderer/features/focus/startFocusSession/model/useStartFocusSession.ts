import { useDispatch } from "react-redux";
import {
  selectSession,
  type Session,
  useSessionCreate,
} from "@/entities/Session";
import { showNotification } from "@/shared/model/notification";

type SessionDetails = Partial<Pick<Session, "activity" | "title" | "description">>;

export function useStartFocusSession() {
  const dispatch = useDispatch();
  const createSession = useSessionCreate();

  return ({ activity, title, description }: SessionDetails = {}) => {
    const sessionTitle = title || "Untitled session";
    const id = crypto.randomUUID();

    createSession.mutate(
      {
        id,
        activityId: activity?.id ?? null,
        title: sessionTitle,
        description: description || undefined,
        startedAt: Date.now(),
        pausedAt: null,
        endedAt: null,
        pausedDuration: 0,
      },
      {
        onSuccess: (created) => {
          dispatch(selectSession(created.id));
          showNotification({
            title: "Focus session started",
            message: sessionTitle,
            type: "info",
          });
        },
      },
    );
  };
}
