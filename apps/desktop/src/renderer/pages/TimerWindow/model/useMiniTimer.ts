import { useActiveSessions } from "@/entities/Session";
import { getSessionTiming, useSessionNow } from "@/features/focus/focusTimer";

export function useMiniTimer() {
  const { data: sessions = [] } = useActiveSessions();
  const session = sessions[0] ?? null;
  const now = useSessionNow(session);

  return getSessionTiming(session, now).seconds;
}
