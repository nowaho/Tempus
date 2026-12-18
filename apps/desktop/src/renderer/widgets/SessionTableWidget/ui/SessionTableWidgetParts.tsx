import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/shared/lib/utils";
import {
  SessionTable,
  SessionTableSkeleton,
  type SessionTableProps,
} from "@/entities/Session";
import { ROUTES } from "@/shared/model/routes";

export function Root({
  children,
  className,
  busy,
}: {
  children: ReactNode;
  className?: string;
  busy?: boolean;
}) {
  return (
    <section
      className={cn("flex min-w-0 flex-col gap-5 p-5", className)}
      aria-label="Recent Sessions"
      aria-busy={busy ? "true" : undefined}
    >
      {children}
    </section>
  );
}

interface TableHeaderProps {
  variant: SessionTableProps["variant"];
  text?: string;
  children?: ReactNode;
}

export function Header({ variant, children, text }: TableHeaderProps) {
  return (
    <div className="boardsTitle flex flex-row items-center justify-between gap-2">
      <h2 className="text-left">{text}</h2>
      {variant === "long" && (
        <div className="flex items-center gap-0 [&>*:first-child]:rounded-l-lg [&>*:first-child]:rounded-r-none [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:last-child]:rounded-l-none [&>*:last-child]:rounded-r-lg">
          {children}
        </div>
      )}
    </div>
  );
}

export function Content({ children }: { children: ReactNode }) {
  return <div className="flex min-h-0 min-w-0 flex-col gap-2">{children}</div>;
}

function TableFrame({
  variant,
  children,
}: {
  variant: SessionTableProps["variant"];
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "min-w-0 overflow-auto",
        variant === "long" && "min-h-[650px]",
      )}
    >
      {children}
    </div>
  );
}

export function Table(props: SessionTableProps) {
  return (
    <TableFrame variant={props.variant}>
      <SessionTable {...props} />
    </TableFrame>
  );
}

export function TableSkeleton({
  variant,
}: {
  variant: SessionTableProps["variant"];
}) {
  return (
    <TableFrame variant={variant}>
      <SessionTableSkeleton variant={variant} />
    </TableFrame>
  );
}

export function MoreLink() {
  return (
    <Link
      to={`${ROUTES.SESSIONS}#recent-sessions`}
      className="shrink-0 self-center rounded text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
    >
      See more
    </Link>
  );
}
