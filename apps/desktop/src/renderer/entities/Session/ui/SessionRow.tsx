import type { Session } from "../types";
import { getSessionDisplay } from "../model/getSessionDisplay";
import { Icon } from "@ren/shared/ui/self/Icon";
import { OverflowText } from "./OverflowText";
import type { SessionTableProps } from "./SessionTable";

export function SessionRow({
  session,
  version,
  renderActions,
}: {
  session: Session;
  version: "long" | "short";
  renderActions?: SessionTableProps["renderActions"];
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
    <tr className="group c-border-b">
      <td className="p-2">
        <div
          className="flex min-w-0 items-center gap-2 border-l-[3px] pl-2"
          style={{
            borderLeftColor: activity?.color ?? "var(--custom-gray-400)",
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
      </td>
      {version === "long" && (
        <>
          <td className="p-2">
            <OverflowText text={title} />
          </td>
          <td className="p-2">
            <OverflowText text={session.description || "—"} />
          </td>
        </>
      )}
      <td className="p-2">
        <OverflowText text={version === "long" ? period : date} />
      </td>
      <td className={renderActions ? "relative p-2 pr-10" : "p-2"}>
        <OverflowText text={fullTime}>
          {time}
          {total !== null && (
            <span className="text-[var(--custom-gray-400)]"> ({percent}%)</span>
          )}
        </OverflowText>
        {renderActions?.(session, summary)}
      </td>
    </tr>
  );
}
