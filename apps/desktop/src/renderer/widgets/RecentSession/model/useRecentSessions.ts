import { useAppSelector } from "@ren/app/hooks";
import { mockSessions, type SessionTableProps } from "@ren/entities/Session";
import {
  selectActiveSessions,
  selectCurrentSession,
} from "@ren/features/focusSession/activeSessionsSlice";

export function useRecentSessions(
  version: NonNullable<SessionTableProps["version"]>,
) {
  const activeSessions = useAppSelector(selectActiveSessions);
  const selectedSession = useAppSelector(selectCurrentSession);
  const currentSession =
    selectedSession?.endedAt === null ? selectedSession : null;
  const sessionsById = new Map(
    [...mockSessions, ...activeSessions].map((session) => [
      session.id,
      session,
    ]),
  );
  const history = [...sessionsById.values()]
    .filter((session) => session.id !== currentSession?.id)
    .sort((a, b) => (b.endedAt ?? b.startedAt) - (a.endedAt ?? a.startedAt));
  const sessions = currentSession ? [currentSession, ...history] : history;

  return {
    visibleSessions: version === "short" ? sessions.slice(0, 5) : sessions,
    showSeeMore: version === "short" && sessions.length > 5,
  };
}
