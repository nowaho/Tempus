import type { SessionTableProps } from "@/entities/Session";
import { SessionOptions } from "@/features/SessionOptions";
import { useRecentSessions } from "./model/useRecentSessions";
import * as Recent from "./ui/RecentSessionParts";
import { TwoSidePicker } from "@/shared/ui";
import { useState } from "react";


interface RecentSessionProps {
  className?: string;
  version?: SessionTableProps["version"];
}
const OPTIONS = ["Page 1", "Page 2", "Page 3"];

export function RecentSession({
  className,
  version = "short",
}: RecentSessionProps) {
  const { visibleSessions, showSeeMore } = useRecentSessions(version);
  const [index, setIndex] = useState(0);

  return (
    <Recent.Root className={className}>
      <Recent.Header
        version={version}
        text={"Recent Sessions"}
      >
        <TwoSidePicker
          value={OPTIONS[index]}
          onPrev={() => setIndex((i) => Math.max(0, i - 1))}
          onNext={() => setIndex((i) => Math.min(OPTIONS.length - 1, i + 1))}
          prevDisabled={index === 0}
          nextDisabled={index === OPTIONS.length - 1}
          prevAriaLabel="Previous period"
          nextAriaLabel="Next period"
        />
      </Recent.Header>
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
