const pad = (value: number) => String(value).padStart(2, "0");

/**
 * Formats a timestamp as local date (`YYYY-MM-DD`) and time (`HH:mm`)
 * values suitable for `<input type="date">` and `<input type="time">`.
 */
export function formatSessionStart(timestamp: number) {
  const date = new Date(timestamp);

  return {
    startDate: `${String(date.getFullYear()).padStart(4, "0")}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
    startTime: `${pad(date.getHours())}:${pad(date.getMinutes())}`,
  };
}

/**
 * Parses local date and time input values into an epoch timestamp.
 * Returns `NaN` when the values cannot be parsed.
 */
export function parseLocalDateTime(date: string, time: string): number {
  const timestamp = Date.parse(`${date}T${time}`);
  return Number.isFinite(timestamp) ? timestamp : Number.NaN;
}

/** Formats a whole number of minutes as `1 h 30 min`. */
export function formatMinutes(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;

  if (hours === 0) return `${rest} min`;
  if (rest === 0) return `${hours} h`;
  return `${hours} h ${rest} min`;
}
