import { useEffect, useState } from "react";
import { useActiveSessions } from "@/entities/Session";
import { getSessionTiming } from "@/features/focus/focusTimer";

export function useMiniTimer() {
  const { data: sessions = [] } = useActiveSessions();
  const session = sessions[0] ?? null;
  const isRunning = session !== null && session.endedAt === null;
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!isRunning) return;
    setNow(Date.now());
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, [isRunning, session?.id]);

  return getSessionTiming(session, now).seconds;
}
