import { useSelector } from "react-redux";
import { useAsync } from "@/shared/hooks";
import { sessionApi } from "@/entities/Session/api";
import { selectActiveSessions, selectCurrentSession } from "@/entities/Session";
import type { Session } from "@/entities/Session/types";

export function useRecentSessions(
  type SessionTableProps,
  selectActiveSessions,
  selectCurrentSession,
} from "@/entities/Session";

export function useRecentSessions(
  version: NonNullable<SessionTableProps["version"]>,
) {
  const { data, error, isLoading } = useAsync<Session[]>(() =>
    sessionApi.getAll(),
  );
  const selectedSession = useSelector(selectCurrentSession);
  const currentSessionId =
    selectedSession?.id;
    allSessions = [...sessionsFromApi];
      session,
    ]),
  );
  const history = allSessions
    .filter((session) => session.id !== currentSession?.id)
    .sort((a, b) => (b.endedAt ?? b.startedAt) - (a.endedAt ?? a.startedAt));
  const sessions = currentSession ? [currentSession, ...history] : history;

  return {
    visibleSessions: version === "short" ? sessions.slice(0, 5) : sessions,
    showSeeMore: version === "short" && sessions.length > 5,
    isLoading,
    error,
  };
}
