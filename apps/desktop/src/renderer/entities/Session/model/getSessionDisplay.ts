import type { Session } from "../types";
import { formatMinutes } from "@/shared/lib/utils/formatMinutes";

import { formatDate } from "@/shared/lib/utils/formatDate";
import { getOpenSessionPause, getSessionPausedMs } from "./sessionFocus";

export function getSessionDisplay(session: Session) {
  const { activity, title, startedAt, endedAt } = session;
  const openPause = getOpenSessionPause(session);
  const finishedAt = endedAt ?? openPause?.startedAt ?? null;
  const total =
    finishedAt === null ? null : Math.max(0, finishedAt - startedAt);
  const focus =
    total === null || finishedAt === null
      ? null
      : Math.max(0, total - getSessionPausedMs(session, finishedAt));
  const percent =
    total && focus !== null ? Math.round((focus / total) * 100) : 0;
  const duration = (value: number) => formatMinutes(Math.floor(value / 60000));
  const time = total === null ? "In progress" : duration(total);
  const fullTime = total === null ? time : `${time} (${percent}%)`;
  const period = `${formatDate(startedAt)} — ${endedAt === null ? "In progress" : formatDate(endedAt)}`;
  const date = endedAt === null ? "In progress" : formatDate(endedAt);

  const summary = [
    activity?.name ?? "No activity",
    title,
    session.description,
    period,
    fullTime,
  ]
    .filter(Boolean)
    .join("\n");
  return {
    activity,
    title,
    total,
    percent,
    time,
    fullTime,
    period,
    date,
    summary,
  };
}
