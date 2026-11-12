import type { Session } from "@ren/entities/Session";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ren/shared/ui/shadcn/tooltip";
import { formatDate } from "@ren/shared/utils/formatDate";
import { formatTime } from "@ren/shared/utils/formatTime";
import { TIMELINE_ROW_HEIGHT } from "../model/useSessionTimeline";
import type { layoutSessions } from "../model/timeline";

interface TimelineSessionProps {
  item: ReturnType<typeof layoutSessions>["items"][number];
  now: number;
  onSessionClick?: (session: Session) => void;
}

export function TimelineSession({ item, now, onSessionClick }: TimelineSessionProps) {
  const { session, row, left, width } = item;
  const name = session.activity?.name ?? "No activity";
  const finishedAt = session.endedAt ?? now;
  const seconds = Math.floor(Math.max(0, finishedAt - session.startedAt) / 1000);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={() => onSessionClick?.(session)}
          aria-label={`${session.title}, ${formatDate(session.startedAt)}`}
          className="absolute z-10 h-7 overflow-hidden rounded-lg px-2 text-left text-xs font-semibold text-white shadow-sm focus-visible:z-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          style={{ left: `${left}%`, width: `${width}%`, top: row * TIMELINE_ROW_HEIGHT, backgroundColor: session.activity?.color || "#6b7280" }}
        >
          <span className="block truncate [text-shadow:0_1px_3px_rgb(0_0_0/80%)]">{session.title}</span>
        </button>
      </TooltipTrigger>
      <TooltipContent>
        <p className="break-words font-semibold">{session.title}</p>
        <p className="mt-1">{name}</p>
        {session.description && (
          <p className="mt-1 whitespace-pre-wrap break-words">{session.description}</p>
        )}
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
          <dt>Start</dt><dd>{formatDate(session.startedAt)}</dd>
          <dt>End</dt><dd>{session.endedAt === null ? "In progress" : formatDate(session.endedAt)}</dd>
          <dt>Duration</dt><dd>{formatTime(seconds)}</dd>
        </dl>
      </TooltipContent>
    </Tooltip>
  );
}
