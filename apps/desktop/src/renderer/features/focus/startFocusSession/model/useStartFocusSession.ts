import { useDispatch } from "react-redux";
import { startSession, type Session } from "@ren/entities/Session";

type SessionDetails = Partial<Pick<Session, "activity" | "title" | "description">>;

export function useStartFocusSession() {
  const dispatch = useDispatch();

  return ({ activity, title, description }: SessionDetails = {}) => {
    dispatch(
      startSession({
        id: crypto.randomUUID(),
        activity: activity ?? null,
        title: title || "Untitled session",
        description: description || undefined,
        startedAt: Date.now(),
        pausedAt: null,
        endedAt: null,
        pausedDuration: 0,
      }),
    );
  };
}
