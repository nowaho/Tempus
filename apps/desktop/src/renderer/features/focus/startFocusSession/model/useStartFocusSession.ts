import { useDispatch } from "react-redux";
import { startSession, type Session } from "@/entities/Session";
import { showNotification } from "@/shared/model/notification";

type SessionDetails = Partial<Pick<Session, "activity" | "title" | "description">>;

export function useStartFocusSession() {
  const dispatch = useDispatch();

  return ({ activity, title, description }: SessionDetails = {}) => {
    const sessionTitle = title || "Untitled session";

    dispatch(
      startSession({
        id: crypto.randomUUID(),
        activity: activity ?? null,
        title: sessionTitle,
        description: description || undefined,
        startedAt: Date.now(),
        pausedAt: null,
        endedAt: null,
        pausedDuration: 0,
      }),
    );

    showNotification({
      title: "Focus session started",
      message: sessionTitle,
      type: "info",
    });
  };
}
