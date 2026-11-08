import { useCallback, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@ren/app/hooks";
import { mockActivities, type Activity } from "@ren/entities/Activity";
import {
  selectCurrentSession,
  toggleSession,
  endSession,
  changeActivity,
  selectActiveSessions,
  selectSession,
} from "@ren/features/focusSession";
import { getSessionTiming } from "./getSessionTiming";

export function useFocusWidget() {
  const dispatch = useAppDispatch();
  const session = useAppSelector(selectCurrentSession);
  const sessions = useAppSelector(selectActiveSessions);
  const isRunning = session !== null && session.endedAt === null;
  const [now, setNow] = useState(() => Date.now());

  // Keep ticking during pauses so the pause duration remains live.
  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [isRunning, session?.id]);

  const togglePause = useCallback(() => {
    const timestamp = Date.now();
    dispatch(toggleSession(timestamp));
    setNow(timestamp);
  }, [dispatch]);

  const stop = useCallback(() => {
    dispatch(endSession());
  }, [dispatch]);

  const newSession = useCallback(() => {
    dispatch(selectSession(null));
  }, [dispatch]);

  const changeSession = useCallback(
    (id: string) => {
      dispatch(selectSession(id));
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
    timer: {
      ...getSessionTiming(session, now),
      activity: session?.activity ?? null,
      activities: mockActivities,
      sessions,
      selectedSessionId: session?.id ?? null,
      isRunning,
      isPaused: isRunning && session.pausedAt !== null,
    },
    actions: {
      onPause: togglePause,
      onResume: togglePause,
      onStop: stop,
      onActivitySelect: selectActivity,
      onSessionSelect: changeSession,
      onNewSession: newSession,
    },
  };
}
