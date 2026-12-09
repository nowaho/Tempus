import { useDispatch } from "react-redux";
import {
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

  return {
    isPaused: session.pausedAt !== null,
    togglePause: () => {
      if (session.pausedAt !== null) {
        updateSession.mutate({
          id: session.id,
          data: {
            pausedAt: null,
            pausedDuration:
              session.pausedDuration +
              Math.max(0, Date.now() - session.pausedAt),
          },
        });
        return;
      }

      updateSession.mutate({
        id: session.id,
        data: { pausedAt: Date.now() },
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
