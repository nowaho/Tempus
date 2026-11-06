import {
  selectCurrentSession,
  toggleSession as toggleSessionAction,
  endSession as endSessionAction,
} from "@ren/features/focusTimer/FocusSlice";
import { useAppDispatch, useAppSelector } from "@ren/app/hooks.ts";
import { useCallback, useEffect, useState } from "react";

export function useFocusWidget() {
  const dispatch = useAppDispatch();
  const currentSession = useAppSelector(selectCurrentSession);
  const activity = currentSession?.activity ?? null;
  const isRunning = currentSession !== null && currentSession.endedAt === null;
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [isRunning, currentSession?.id]);

  const seconds = currentSession
    ? Math.max(
        0,
        Math.floor(
          ((currentSession.endedAt ?? currentSession.pausedAt ?? now) -
            currentSession.startedAt -
            currentSession.pausedDuration) /
            1000,
        ),
      )
    : 0;

  const isPaused = isRunning && currentSession.pausedAt !== null;

  const toggleSession = useCallback(() => {
    const timestamp = Date.now();
    dispatch(toggleSessionAction(timestamp));
    setNow(timestamp);
  }, [dispatch]);

  const endSession = useCallback(() => {
    dispatch(endSessionAction());
  }, [dispatch]);

  // Store durations in milliseconds; convert the total to seconds for formatTime.
  const pausedDuration = currentSession
    ? Math.max(
        0,
        Math.floor(
          (currentSession.pausedDuration +
            (currentSession.pausedAt
              ? Math.max(
                  0,
                  (currentSession.endedAt ?? now) - currentSession.pausedAt,
                )
              : 0)) /
            1000,
        ),
      )
    : 0;

  return {
    showSessionForm: !isRunning,
    timerProps: {
      seconds,
      pausedDuration,
      activity,
      isRunning,
      isPaused,
      onPause: toggleSession,
      onResume: toggleSession,
      onStop: endSession,
    },
  };
}
