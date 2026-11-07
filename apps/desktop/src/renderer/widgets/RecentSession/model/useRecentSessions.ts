import { useAppSelector } from "@ren/app/hooks";
import { mockSessions, type SessionTableProps } from "@ren/entities/Session";
import { selectCurrentSession } from "@ren/features/focusTimer/FocusSlice";

export function useRecentSessions(
  version: NonNullable<SessionTableProps["version"]>,
) {
  const reduxSessions = useAppSelector((state) => state.focusSession.sessions);
  const selectedSession = useAppSelector(selectCurrentSession);
  const currentSession =
    selectedSession?.endedAt === null ? selectedSession : null;
  const sessionsById = new Map(
    [...mockSessions, ...reduxSessions].map((session) => [session.id, session]),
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
