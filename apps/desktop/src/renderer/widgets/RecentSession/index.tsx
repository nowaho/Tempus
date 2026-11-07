import type { SessionTableProps } from "@ren/entities/Session";
import { SessionOptions } from "@ren/features/SessionOptions";
import { useRecentSessions } from "./model/useRecentSessions";
import * as Recent from "./ui/RecentSessionParts";

interface RecentSessionProps {
  className?: string;
  version?: SessionTableProps["version"];
}

export function RecentSession({
  className,
  version = "short",
}: RecentSessionProps) {
  const { visibleSessions, showSeeMore } = useRecentSessions(version);

  return (
    <Recent.Root className={className}>
      <Recent.Title />
      <Recent.Content>
        <Recent.Table
          sessions={visibleSessions}
          version={version}
          renderActions={(session, summary) => (
            <SessionOptions session={session} summary={summary} />
          )}
        />
        {showSeeMore && <Recent.MoreLink />}
      </Recent.Content>
    </Recent.Root>
  );
}
