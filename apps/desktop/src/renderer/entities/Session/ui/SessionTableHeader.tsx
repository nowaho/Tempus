import { TableHead, TableHeader, TableRow } from "@/shared/ui";
import {
  SESSION_TABLE_HEADERS,
  type SessionTableVariant,
} from "./sessionTableHeaders";

export function SessionTableHeader({
  variant,
}: {
  variant: SessionTableVariant;
}) {
  const headers = SESSION_TABLE_HEADERS[variant];

  return (
    <TableHeader>
      <TableRow className="c-border-b transition-none hover:bg-transparent has-aria-expanded:bg-transparent data-[state=selected]:bg-transparent">
        {headers.map((header) => (
          <TableHead
            key={header}
            scope="col"
            className="h-auto py-2 font-bold text-muted-foreground"
          >
            {header}
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
  );
}
