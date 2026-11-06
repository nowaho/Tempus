import { Tooltip } from "radix-ui";
import type { Session } from "@ren/entities/Session";
import { formatMinutes } from "@ren/shared/utils/formatMinutes";
import { OverflowText } from "./OverflowText";

export interface StatisticTableProps {
  sessions: readonly Session[];
  version?: "long" | "short";
}

const formatDate = (timestamp: number) => new Date(timestamp).toLocaleString();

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
        <OverflowText text={activity?.name ?? "No activity"} />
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

export function StatisticTable({
  sessions,
  version = "long",
}: StatisticTableProps) {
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
