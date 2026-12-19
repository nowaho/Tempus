import { formatDate } from "@/shared/lib/utils/formatDate";
import { formatTime } from "@/shared/lib/utils/formatTime";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui";
import type { Session } from "@/entities/Session";
import { ROW_HEIGHT, type TimelineItem } from "../model/timeline";

interface SessionBarProps {
  item: TimelineItem;
  now: number;
  onSessionClick?: (session: Session) => void;
}

export function SessionBar({ item, now, onSessionClick }: SessionBarProps) {
  const { session, row, left, width } = item;
  const seconds = Math.floor(Math.max(0, (session.endedAt ?? now) - session.startedAt) / 1000);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={() => onSessionClick?.(session)}
          aria-label={`${session.title}, ${formatDate(session.startedAt)}`}
          className="absolute z-10 h-7 overflow-hidden rounded-lg px-2 text-left text-xs font-semibold text-white shadow-sm focus-visible:z-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          style={{
            left: `${left}%`,
            width: `${width}%`,
            top: row * ROW_HEIGHT,
            backgroundColor: session.activity?.color || "#737373",
          }}
        >
          <span className="block truncate [text-shadow:var(--text-shadow-on-color)]">{session.title}</span>
        </button>
      </TooltipTrigger>
      <TooltipContent>
        <p className="break-words font-semibold">{session.title}</p>
        <p className="mt-1">{session.activity?.name ?? "No activity"}</p>
        {session.description && (
          <p className="mt-1 whitespace-pre-wrap break-words">{session.description}</p>
        )}
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
          <dt>Start</dt>
          <dd>{formatDate(session.startedAt)}</dd>
          <dt>End</dt>
          <dd>{session.endedAt === null ? "In progress" : formatDate(session.endedAt)}</dd>
          <dt>Duration</dt>
          <dd>{formatTime(seconds)}</dd>
        </dl>
      </TooltipContent>
    </Tooltip>
  );
}
