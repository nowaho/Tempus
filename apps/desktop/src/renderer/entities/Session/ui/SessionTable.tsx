import { Tooltip } from "radix-ui";
import type { ReactNode } from "react";
import type { Session } from "../types";
import { SessionRow } from "./SessionRow";

export interface SessionTableProps {
  sessions: readonly Session[];
  version?: "long" | "short";
  renderActions?: (session: Session, summary: string) => ReactNode;
}

export function SessionTable({
  sessions,
  version = "long",
  renderActions,
}: SessionTableProps) {
  const headers =
    version === "long"
      ? ["Activity", "Title", "Description", "Session period", "Session time"]
      : ["Activity", "End Session", "Session time"];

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
                renderActions={renderActions}
              />
            ))
          )}
        </tbody>
      </table>
    </Tooltip.Provider>
  );
}
