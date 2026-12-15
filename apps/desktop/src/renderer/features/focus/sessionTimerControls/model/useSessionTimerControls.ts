import { useDispatch } from "react-redux";
import {
  isSessionPaused,
  selectSession,
  useActiveSessions,
  useCurrentSession,
  useSessionEnd,
  useSessionUpdate,
} from "@/entities/Session";
import { showNotification } from "@/shared/model/notification";

export function useSessionTimerControls() {
  const endSessionMutation = useSessionEnd();
  const updateSession = useSessionUpdate();
  const { data: sessions = [] } = useActiveSessions();
  const dispatch = useDispatch();
  const session = useCurrentSession();

  if (!session || session.endedAt !== null) return null;

  const paused = isSessionPaused(session);

  return {
    isPaused: paused,
    togglePause: () => {
      updateSession.mutate({
        id: session.id,
        data: { pauseAction: paused ? "stop" : "start" },
      });
    },
    stop: () => {
      endSessionMutation.mutate(session.id, {
        onSuccess: () => {
          const nextSession =
            sessions.find((item) => item.id !== session.id) ?? null;
          dispatch(selectSession(nextSession?.id ?? null));
          showNotification({
            title: "Focus session finished",
            message: session.title,
            type: "success",
          });
        },
      });
    },
  };
}
