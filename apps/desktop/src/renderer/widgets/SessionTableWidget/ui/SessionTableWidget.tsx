import { useMemo, useState } from "react";
import type { SessionTableProps } from "@/entities/Session";
import { SessionOptions } from "@/features/SessionOptions";
import { TwoSidePicker } from "@/shared/ui";

import {
  DEFAULT_SESSION_SORT_STATE,
  type SessionSortState,
} from "../model/sessionSort";
import { useSessionTable } from "../model/useSessionTable";
import * as Recent from "./SessionTableWidgetParts";
import { SessionSortButton } from "./SessionSortButton";
import { SessionSortDirectionButton } from "./SessionSortDirectionButton";

interface SessionTableWidgetProps {
  className?: string;
  variant?: SessionTableProps["variant"];
}

export function SessionTableWidget(props: SessionTableWidgetProps) {
  const { className, variant = "short" } = props;
  const [index, setIndex] = useState(0);
  const [sort, setSort] = useState<SessionSortState>(
    DEFAULT_SESSION_SORT_STATE,
  );

  const sortRules = useMemo(
    () => [{ field: sort.field, direction: sort.direction }],
    [sort.field, sort.direction],
  );

  const { visibleSessions, isNext, isLoading, showSeeMore, error } =
    useSessionTable(variant, index + 1, sortRules);
  const isPrev = index !== 0;
  const controlsDisabled = isLoading || Boolean(error);
  const headerText =
    variant === "long" ? "Your Sessions" : "Recent Sessions";

  return (
    <Recent.Root className={className} busy={isLoading}>
      <Recent.Header variant={variant} text={headerText}>
        <SessionSortDirectionButton
          direction={sort.direction}
          disabled={controlsDisabled}
          onToggle={() => {
            setSort((current) => ({
              ...current,
              direction: current.direction === "asc" ? "desc" : "asc",
            }));
            setIndex(0);
          }}
        />
        <SessionSortButton
          value={sort.field}
          disabled={controlsDisabled}
          onChange={(field) => {
            setSort((current) => ({ ...current, field }));
            setIndex(0);
          }}
        />
        {(isPrev || isNext) && (
          <TwoSidePicker
            value={`Page ${index + 1}`}
            onPrev={() => setIndex((i) => Math.max(0, i - 1))}
            onNext={() => setIndex((i) => i + 1)}
            prevDisabled={controlsDisabled || !isPrev}
            nextDisabled={controlsDisabled || !isNext}
            prevAriaLabel="Previous page"
            nextAriaLabel="Next page"
            className="gap-0 rounded-none p-0 [&>button:first-child]:rounded-none [&>button:last-child]:rounded-r-lg"
          />
        )}
      </Recent.Header>

      <Recent.Content>
        {isLoading ? (
          <Recent.TableSkeleton variant={variant} />
        ) : error ? (
          <>Error loading sessions. {error.message}</>
        ) : (
          <>
            <Recent.Table
              sessions={visibleSessions}
              variant={variant}
              renderActions={(session, summary) => (
                <SessionOptions session={session} summary={summary} />
              )}
            />

            {showSeeMore && <Recent.MoreLink />}
          </>
        )}
      </Recent.Content>
    </Recent.Root>
  );
}
