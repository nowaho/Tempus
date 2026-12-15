import { useLayoutEffect, useState } from "react";
import { isSessionPaused, useCurrentSession } from "@/entities/Session";
import { getSessionTiming } from "./getSessionTiming.ts";

export function useFocusTimer() {
  const session = useCurrentSession();
  // A paused session still counts as running until it ends.
  const isRunning = session !== null && session.endedAt === null;
  const isPaused = session !== null && isSessionPaused(session);
  const [now, setNow] = useState(() => Date.now());

  useLayoutEffect(() => {
    if (!isRunning) return;
    // Refresh before paint when the selected session or its pause state changes.
    const tick = () => setNow(Date.now());
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [isRunning, session?.id, isPaused]);

  return {
    ...getSessionTiming(session, now),
    isRunning,
  };
}
