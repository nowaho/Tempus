import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { twMerge } from "tailwind-merge";
import { SessionTable, type SessionTableProps } from "@/entities/Session";
import { ROUTES } from "@/shared/model/routes";

export function Root({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={twMerge("flex min-w-0 flex-col gap-5 p-5", className)}
      aria-label="Recent Sessions"
    >
      {children}
    </section>
  );
}

interface TableHeaderProps {
  version: SessionTableProps["version"]
  text?: string
  children?: React.ReactNode
}

export function Header({version, children, text}: TableHeaderProps) {
  return (
    <>
      <div className="boardsTitle flex flex-row justify-between">
        <h2 className="text-left">{text}</h2>
        { version == "long" && children}
      </div>
    </>
  );
}

export function Content({ children }: { children: ReactNode }) {
  return <div className="flex min-h-0 min-w-0 flex-col gap-2">{children}</div>;
}

export function Table(props: SessionTableProps) {
  const {version} = props
  return (
    <div className={`${version === "long" && "min-h-[650px]"} min-w-0 overflow-auto`}>
      <SessionTable {...props} />
    </div>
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
