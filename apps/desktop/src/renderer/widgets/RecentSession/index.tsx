import { useAppSelector } from "@ren/app/hooks";
import { mockSessions } from "@ren/entities/Session";
import { StatisticTable } from "@ren/entities/statistic/ui/StatisticTable";

export function RecentSession({
  className = "",
  version = "short",
}: {
  className?: string;
  version?: "long" | "short";
}) {
  const sessions = useAppSelector((state) => state.focusSession.sessions);
  const sessionIds = new Set(sessions.map((session) => session.id));
  const recentSessions = [
    ...sessions,
    ...mockSessions.filter((session) => !sessionIds.has(session.id)),
  ]
    .filter((session) => session.endedAt !== null)
    .sort((a, b) => (b.endedAt ?? 0) - (a.endedAt ?? 0))
    .slice(0, 6);

  return (
    <section
      className={`flex h-[350px] min-w-0 flex-col gap-5 p-5 ${className}`}
      aria-label="Recent Sessions"
    >
      <h2 className="boardsTitle text-center">Recent Sessions</h2>
      <div className="min-w-0 overflow-auto">
        <StatisticTable sessions={recentSessions} version={version} />
      </div>
    </section>
  );
}
