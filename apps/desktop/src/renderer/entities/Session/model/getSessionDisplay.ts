import type { Session } from "../types";
import { formatMinutes } from "@ren/shared/utils/formatMinutes";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "2-digit",
});
const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const formatDate = (timestamp: number) =>
  `${dateFormatter.format(timestamp)}, ${timeFormatter.format(timestamp)}`;

export function getSessionDisplay(session: Session) {
  const {
    activity,
    description,
    startedAt,
    pausedAt,
    endedAt,
    pausedDuration,
  } = session;
  const finishedAt = endedAt ?? pausedAt;
  const total =
    finishedAt === null ? null : Math.max(0, finishedAt - startedAt);
  const finalPause =
    endedAt !== null && pausedAt !== null ? Math.max(0, endedAt - pausedAt) : 0;
  const focus =
    total === null ? null : Math.max(0, total - pausedDuration - finalPause);
  const percent =
    total && focus !== null ? Math.round((focus / total) * 100) : 0;
  const duration = (value: number) => formatMinutes(Math.floor(value / 60000));
  const time = total === null ? "In progress" : duration(total);
  const fullTime = total === null ? time : `${time} (${percent}%)`;
  const period = `${formatDate(startedAt)} — ${endedAt === null ? "In progress" : formatDate(endedAt)}`;
  const date = endedAt === null ? "In progress" : formatDate(endedAt);

  const summary = [
    activity?.name ?? "No activity",
    description,
    period,
    fullTime,
  ]
    .filter(Boolean)
    .join("\n");
  return {
    activity,
    description,
    total,
    percent,
    time,
    fullTime,
    period,
    date,
    summary,
  };
}
