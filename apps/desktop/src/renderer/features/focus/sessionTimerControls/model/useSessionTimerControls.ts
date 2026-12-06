import { useDispatch, useSelector } from "react-redux";
import {
  endSession,
  selectCurrentSession,
  toggleSession,
  useSessionEnd,
} from "@/entities/Session";
import { showNotification } from "@/shared/model/notification";

export function useSessionTimerControls() {
  const endSessionMutation = useSessionEnd();
  const dispatch = useDispatch()
  const session = useSelector(selectCurrentSession);

  if (!session || session.endedAt !== null) return null;

  return {
    isPaused: session.pausedAt !== null,
    togglePause: () => dispatch(toggleSession()),
    stop: () => {
      endSessionMutation.mutate(session.id, {
        onSuccess: () => {
          dispatch(endSession())
          showNotification({
            title: 'Focus session finished',
            message: session.title,
            type: 'success',
          })
        },
      })
    },
  };
}
