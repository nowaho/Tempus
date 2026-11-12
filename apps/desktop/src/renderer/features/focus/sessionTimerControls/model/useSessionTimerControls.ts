import { useDispatch, useSelector } from "react-redux";
import {
  endSession,
  selectCurrentSession,
  toggleSession,
} from "@ren/entities/Session";

export function useSessionTimerControls() {
  const dispatch = useDispatch();
  const session = useSelector(selectCurrentSession);

  if (!session || session.endedAt !== null) return null;

  return {
    isPaused: session.pausedAt !== null,
    togglePause: () => dispatch(toggleSession()),
    stop: () => dispatch(endSession()),
  };
}
