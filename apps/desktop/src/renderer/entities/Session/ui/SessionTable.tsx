import type { ReactNode } from "react";
import { Table, TableBody, TooltipProvider } from "@/shared/ui";
import type { Session } from "../types";
import { SessionRow } from "./SessionRow";
import { SessionTableEmpty } from "./SessionTableEmpty";
import { SessionTableHeader } from "./SessionTableHeader";
import {
  SESSION_TABLE_HEADERS,
  type SessionTableVariant,
} from "./sessionTableHeaders";

export interface SessionTableProps {
  sessions: readonly Session[];
  variant?: SessionTableVariant;
  renderActions?: (session: Session, summary: string) => ReactNode;
}

export function SessionTable({
  sessions,
  variant = "long",
  renderActions,
}: SessionTableProps) {
  const headers = SESSION_TABLE_HEADERS[variant];

  return (
    <TooltipProvider delayDuration={200}>
      <Table className="table-fixed text-left">
        <SessionTableHeader variant={variant} />
        <TableBody
          className={
            sessions.length === 0
              ? undefined
              : "[&_tr:last-child]:border-b!"
          }
        >
          {sessions.length === 0 ? (
            <SessionTableEmpty colSpan={headers.length} />
          ) : (
            sessions.map((session, index) => (
              <SessionRow
                key={session.id}
                session={session}
                variant={variant}
                renderActions={renderActions}
                index={index}
              />
            ))
          )}
        </TableBody>
      </Table>
    </TooltipProvider>
  );
}
