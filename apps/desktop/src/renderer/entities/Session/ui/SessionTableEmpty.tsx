import { TableCell, TableRow } from "@/shared/ui";

export function SessionTableEmpty({ colSpan }: { colSpan: number }) {
  return (
    <TableRow className="border-0 transition-none hover:bg-transparent has-aria-expanded:bg-transparent data-[state=selected]:bg-transparent">
      <TableCell
        colSpan={colSpan}
        className="p-5 text-center text-muted-foreground"
      >
        No sessions yet.
      </TableCell>
    </TableRow>
  );
}
