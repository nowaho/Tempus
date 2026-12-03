
import type { SessionTableProps } from "@/entities/Session";
import { SessionOptions } from "@/features/SessionOptions";
import { TwoSidePicker } from "@/shared/ui";
import { useState } from "react";

import { useRecentSessions } from "./model/useRecentSessions";
import * as Recent from "./ui/RecentSessionParts";

interface RecentSessionProps {
  className?: string;
  version?: SessionTableProps["version"];
}

export function RecentSession(props: RecentSessionProps) {
  const {
    className,
    version = "short",
  } = props
  const [index, setIndex] = useState(0);

  const {
    visibleSessions,
    isNext,
    isLoading,
    showSeeMore,
    error,
  } = useRecentSessions(version, index + 1);
  const isPrev = index !== 0

  console.log("isPreview: " + !isPrev, "isNext: " + isNext );

  if (isLoading) {
    return (
      <Recent.Root className={className}>
        <Recent.Header
          version={version}
          text="Recent Sessions"
        />
        <Recent.Content>Loading sessions...</Recent.Content>
      </Recent.Root>
    );
  }

  if (error) {
    return (
      <Recent.Root className={className}>
        <Recent.Header
          version={version}
          text="Recent Sessions"
        />
        <Recent.Content>
          Error loading sessions. {error.message}
        </Recent.Content>
      </Recent.Root>
    );
  }

  return (
    <Recent.Root className={className}>
      <Recent.Header
        version={version}
        text="Recent Sessions"
      >
        {(isPrev || isNext) && (
          <TwoSidePicker
            value={`Page ${index + 1}`}
            onPrev={() =>
              setIndex((i) => Math.max(0, i - 1))
            }
            onNext={() => setIndex((i) => i + 1)}
            prevDisabled={!isPrev}
            nextDisabled={!isNext}
            prevAriaLabel="Previous page"
            nextAriaLabel="Next page"
          />
        )}
      </Recent.Header>

      <Recent.Content>
        <Recent.Table
          sessions={visibleSessions}
          version={version}
          renderActions={(session, summary) => (
            <SessionOptions
              session={session}
              summary={summary}
            />
          )}
        />

        {showSeeMore && <Recent.MoreLink />}
      </Recent.Content>
    </Recent.Root>
  );
}
