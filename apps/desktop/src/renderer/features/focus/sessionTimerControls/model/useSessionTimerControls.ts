import { useDispatch, useSelector } from "react-redux";
import {
  endSession,
  selectCurrentSession,
  toggleSession,
} from "@/entities/Session";
import { showNotification } from "@/shared/model/notification";

export function useSessionTimerControls() {
  const dispatch = useDispatch();
  const session = useSelector(selectCurrentSession);

  if (!session || session.endedAt !== null) return null;

  return {
    isPaused: session.pausedAt !== null,
    togglePause: () => dispatch(toggleSession()),
    stop: () => {
      dispatch(endSession());
      showNotification({
        title: "Focus session finished",
        message: session.title,
        type: "success",
      });
    },
  };
}
