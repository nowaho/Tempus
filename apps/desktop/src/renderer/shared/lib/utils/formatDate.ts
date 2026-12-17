const currentYearFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const otherYearFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** Formats a Unix timestamp in milliseconds as local time (HH:mm). */
export function formatClockTime(timestamp: number): string {
  return timeFormatter.format(timestamp);
}

/** Formats a Unix timestamp in milliseconds as a local date and time. */
export function formatDate(timestamp: number): string {
  const formatter =
    new Date(timestamp).getFullYear() === new Date().getFullYear()
      ? currentYearFormatter
      : otherYearFormatter;
  return formatter.format(timestamp);
}
