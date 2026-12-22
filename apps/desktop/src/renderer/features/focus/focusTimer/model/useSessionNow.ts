import { useLayoutEffect, useState } from "react";
import { isSessionPaused, type Session } from "@/entities/Session";

const TICK_MS = 1000;

/**
 * Wall-clock timestamp for a live session timer.
 * Refreshes on pause-state changes and ticks on second boundaries so the main
 * timer and the separate mini timer window stay in sync.
 */
export function useSessionNow(session: Session | null): number {
  // A paused session still counts as running until it ends.
  const isRunning = session !== null && session.endedAt === null;
  const isPaused = session !== null && isSessionPaused(session);
  const [now, setNow] = useState(() => Date.now());

  useLayoutEffect(() => {
    if (!isRunning) return;

    const tick = () => setNow(Date.now());
    tick();

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      timeoutId = setTimeout(() => {
        tick();
        schedule();
      }, TICK_MS - (Date.now() % TICK_MS));
    };
    schedule();

    return () => {
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, [isRunning, session?.id, isPaused]);

  return now;
}
