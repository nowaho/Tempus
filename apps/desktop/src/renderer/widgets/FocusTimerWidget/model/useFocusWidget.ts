import { useCallback, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@ren/app/hooks";
import {
  selectCurrentSession,
  toggleSession,
  endSession,
  changeActivity,
  selectActiveSessions,
  selectSession,
} from "@ren/features/focusSession";

import { mockActivities, type Activity } from "@ren/entities/Activity";
import { getSessionTiming } from "./getSessionTiming";

export function useFocusWidget() {
  const dispatch = useAppDispatch();
  const session = useAppSelector(selectCurrentSession);
  const sessions = useAppSelector(selectActiveSessions);
  // A paused session still counts as running until it ends.
  const isRunning = session !== null && session.endedAt === null;
  const [now, setNow] = useState(() => Date.now());

  // Keep ticking during pauses so the pause duration remains live.
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [isRunning, session?.id]);

  const togglePause = useCallback(() => {
    // Use the same timestamp to update the session state and timer display.
    const timestamp = Date.now();
    dispatch(toggleSession(timestamp));
    setNow(timestamp);
  }, [dispatch]);

  const stop = useCallback(() => {
    dispatch(endSession());
  }, [dispatch]);

  const newSession = useCallback(() => {
    // Clear the selected session to show the new session form.
    dispatch(selectSession(null));
  }, [dispatch]);

  const changeSession = useCallback(
    (id: string) => {
      dispatch(selectSession(id));
      // Refresh the selected session's timing without waiting for the next tick.
      setNow(Date.now());
    },
    [dispatch],
  );

  const selectActivity = useCallback(
    (activity: Activity | null) => {
      dispatch(changeActivity(activity));
    },
    [dispatch],
  );

  return {
    // State for the timer display and selection lists.
    timer: {
      ...getSessionTiming(session, now),
      activity: session?.activity ?? null,
      activities: mockActivities, // Use local mock data for now.
      sessions,
      selectedSessionId: session?.id ?? null,
      isRunning,
      isPaused: isRunning && session.pausedAt !== null,
    },
    actions: {
      // Pause and resume share the same state toggle handler.
      onPause: togglePause,
      onResume: togglePause,
      onStop: stop,
      onActivitySelect: selectActivity,
      onSessionSelect: changeSession,
      onNewSession: newSession,
    },
  };
}
