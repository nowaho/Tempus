import { Tooltip } from "radix-ui";
import type { Session } from "../types";
import { formatMinutes } from "@ren/shared/utils/formatMinutes";
import { OverflowText } from "./OverflowText";
import { Icon } from "@ren/shared/ui/self/Icon";

export interface SessionTableProps {
  sessions: readonly Session[];
  version?: "long" | "short";
}

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "2-digit",
});
const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const formatDate = (timestamp: number) =>
  `${dateFormatter.format(timestamp)}, ${timeFormatter.format(timestamp)}`;

function SessionRow({
  session,
  version,
}: {
  session: Session;
  version: "long" | "short";
}) {
  const {
    activity,
    description,
    startedAt,
    pausedAt,
    endedAt,
    pausedDuration,
  } = session;
  const finishedAt = endedAt ?? pausedAt;
  const total =
    finishedAt === null ? null : Math.max(0, finishedAt - startedAt);
  const finalPause =
    endedAt !== null && pausedAt !== null ? Math.max(0, endedAt - pausedAt) : 0;
  const focus =
    total === null ? null : Math.max(0, total - pausedDuration - finalPause);
  const percent =
    total && focus !== null ? Math.round((focus / total) * 100) : 0;
  const duration = (value: number) => formatMinutes(Math.floor(value / 60000));
  const time =
    total === null || focus === null
      ? "In progress"
      : `${duration(total)} / ${duration(focus)}`;
  const fullTime = total === null ? time : `${time} (${percent}%)`;
  const period = `${formatDate(startedAt)} — ${endedAt === null ? "In progress" : formatDate(endedAt)}`;
  const date = endedAt === null ? "In progress" : formatDate(endedAt);

  return (
    <tr className="c-border-b">
      <td className="p-2">
        <div
          className="flex min-w-0 items-center gap-2 border-l-[3px] pl-2"
          style={{ borderLeftColor: activity?.color ?? "var(--custom-gray-400)" }}
        >
          {activity && (
            <span aria-hidden="true" className="shrink-0">
              <Icon name={activity.icon} width={16} height={16} />
            </span>
          )}
          <div className="min-w-0 flex-1">
            <OverflowText text={activity?.name ?? "No activity"} />
          </div>
        </div>
      </td>
      {version === "long" && (
        <td className="p-2">
          <OverflowText text={description || "—"} />
        </td>
      )}
      <td className="p-2">
        <OverflowText text={version === "long" ? period : date} />
      </td>
      <td className="p-2">
        <OverflowText text={fullTime}>
          {time}
          {total !== null && (
            <span className="text-[var(--custom-gray-400)]"> ({percent}%)</span>
          )}
        </OverflowText>
      </td>
    </tr>
  );
}

export function SessionTable({
  sessions,
  version = "long",
}: SessionTableProps) {
  const headers =
    version === "long"
      ? ["Activity", "Description", "Session period", "Total / Focus"]
      : ["Activity", "End Session", "Total / Focus"];

  return (
    <Tooltip.Provider delayDuration={200}>
      <table className="w-full table-fixed text-left text-sm">
        <thead>
          <tr className="c-border-b">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="p-2 text-muted-foreground"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sessions.length === 0 ? (
            <tr>
              <td
                colSpan={headers.length}
                className="p-5 text-center text-muted-foreground"
              >
                No sessions yet.
              </td>
            </tr>
          ) : (
            sessions.map((session) => (
              <SessionRow
                key={session.id}
                session={session}
                version={version}
              />
            ))
          )}
        </tbody>
      </table>
    </Tooltip.Provider>
  );
}
