import type { Session } from "../types";
import { getSessionDisplay } from "../model/getSessionDisplay";
import { Icon, TableCell } from "@/shared/ui";
import { OverflowText } from "./OverflowText";
import type { SessionTableProps } from "./SessionTable";
import { motion } from "framer-motion";

export function SessionRow({
  session,
  variant,
  renderActions,
  index = 0,
}: {
  session: Session;
  variant: "long" | "short";
  renderActions?: SessionTableProps["renderActions"];
  index?: number;
}) {
  const {
    activity,
    title,
    total,
    percent,
    time,
    fullTime,
    period,
    date,
    summary,
  } = getSessionDisplay(session);

  return (
    <motion.tr
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04, ease: "easeOut" }}
      className="group c-border-b transition-none hover:bg-transparent has-aria-expanded:bg-transparent data-[state=selected]:bg-transparent"
      data-slot="table-row"
    >
      <TableCell>
        <div
          className="flex min-w-0 items-center gap-2 border-l-[3px] pl-2"
          style={{
            borderLeftColor: activity?.color ?? "var(--foreground-secondary)",
          }}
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
      </TableCell>
      {variant === "long" && (
        <>
          <TableCell>
            <OverflowText text={title} />
          </TableCell>
          <TableCell>
            <OverflowText text={session.description || "—"} />
          </TableCell>
        </>
      )}
      <TableCell>
        <OverflowText text={variant === "long" ? period : date} />
      </TableCell>
      <TableCell className={renderActions ? "relative pr-10" : undefined}>
        <OverflowText text={fullTime}>
          {time}
          {total !== null && (
            <span className="text-[var(--foreground-secondary)]"> ({percent}%)</span>
          )}
        </OverflowText>
        {renderActions?.(session, summary)}
      </TableCell>
    </motion.tr>
  );
}
