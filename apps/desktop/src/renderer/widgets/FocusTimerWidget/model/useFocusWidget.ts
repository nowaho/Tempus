import { useCallback, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@ren/app/hooks";
import { mockActivities, type Activity } from "@ren/entities/Activity";
import {
  selectCurrentSession,
  toggleSession,
  endSession,
  changeActivity,
} from "@ren/features/focusSession";
import { getSessionTiming } from "./getSessionTiming";

export function useFocusWidget() {
  const dispatch = useAppDispatch();
  const session = useAppSelector(selectCurrentSession);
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
      isRunning,
      isPaused: isRunning && session.pausedAt !== null,
    },
    actions: {
      onPause: togglePause,
      onResume: togglePause,
      onStop: stop,
      onActivitySelect: selectActivity,
    },
  };
}
