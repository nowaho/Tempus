import { useCurrentSession } from "@/entities/Session";
import { getSessionTiming } from "./getSessionTiming.ts";
import { useSessionNow } from "./useSessionNow.ts";

export function useFocusTimer() {
  const session = useCurrentSession();
  // A paused session still counts as running until it ends.
  const isRunning = session !== null && session.endedAt === null;
  const now = useSessionNow(session);

  return {
    ...getSessionTiming(session, now),
    isRunning,
  };
}
