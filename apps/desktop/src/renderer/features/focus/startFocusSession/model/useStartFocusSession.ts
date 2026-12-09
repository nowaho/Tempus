import { useDispatch } from "react-redux";
import { startSession, type Session, useSessionCreate } from "@/entities/Session";
import { showNotification } from "@/shared/model/notification";

type SessionDetails = Partial<Pick<Session, "activity" | "title" | "description">>;

export function useStartFocusSession() {
  const dispatch = useDispatch();
  const mutationCreate = useSessionCreate()

  return ({ activity, title, description }: SessionDetails = {}) => {
    const sessionTitle = title || "Untitled session";
    const defaults = {
      id: crypto.randomUUID(),
      title: sessionTitle,
      description: description || undefined,
      startedAt: Date.now(),
      pausedAt: null,
      endedAt: null,
      pausedDuration: 0,
    }

    mutationCreate.mutate({
      activityId: activity ? activity.id : null ,
      ...defaults
    })

    dispatch(
      startSession({
        activity: activity ?? null,
        ...defaults
      }),
    );

    showNotification({
      title: "Focus session started",
      message: sessionTitle,
      type: "info",
    });
  };
}
