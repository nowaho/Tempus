import { useSelector } from "react-redux";
import type { Session } from "../types";
import { useActiveSessions } from "../api";
import { selectSelectedSessionId } from "./activeSessionsSlice";

/**
 * Combines the UI selection with the React Query session cache.
 * The selected session wins; an unknown id falls back to the first active session.
 */
export function useCurrentSession(): Session | null {
  const selectedSessionId = useSelector(selectSelectedSessionId);
  const { data: sessions = [] } = useActiveSessions();

  if (selectedSessionId === null) return null;
  if (selectedSessionId === "first") return sessions[0] ?? null;
  return (
    sessions.find((session) => session.id === selectedSessionId) ??
    sessions[0] ??
    null
  );
}
