import { DEFAULT_PER_PAGE } from "shared/types";
import { Skeleton, Table, TableBody, TableCell, TableRow } from "@/shared/ui";
import { SessionTableHeader } from "./SessionTableHeader";
import {
  SESSION_TABLE_HEADERS,
  type SessionTableVariant,
} from "./sessionTableHeaders";

const SHORT_VARIANT_ROWS = 5;

const SKELETON_CELL_CLASSES: Record<string, string> = {
  Activity: "h-4 w-24",
  Title: "h-4 w-3/5",
  Description: "h-4 w-4/5",
  "Session period": "h-4 w-4/5",
  "End Session": "h-4 w-4/5",
  "Session time": "h-4 w-16",
};

export function SessionTableSkeleton({
  variant = "long",
}: {
  variant?: SessionTableVariant;
}) {
  const headers = SESSION_TABLE_HEADERS[variant];
  const rows =
    variant === "short" ? SHORT_VARIANT_ROWS : DEFAULT_PER_PAGE;

  return (
    <Table className="table-fixed text-left" aria-hidden="true">
      <SessionTableHeader variant={variant} />
      <TableBody className="[&_tr:last-child]:border-b!">
        {Array.from({ length: rows }, (_, rowIndex) => (
          <TableRow
            key={rowIndex}
            className="c-border-b transition-none hover:bg-transparent has-aria-expanded:bg-transparent data-[state=selected]:bg-transparent"
          >
            {headers.map((header) => (
              <TableCell key={header}>
                <Skeleton
                  aria-hidden="true"
                  className={SKELETON_CELL_CLASSES[header]}
                />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
