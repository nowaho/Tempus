/** Local midnight of the day that contains `timestamp`. */
function startOfLocalDay(timestamp: number): number {
  const date = new Date(timestamp);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}

/** Adds calendar days instead of `DAY_MS` to survive DST transitions. */
function addLocalDays(dayStart: number, days: number): number {
  const date = new Date(dayStart);
  date.setDate(date.getDate() + days);
  return date.getTime();
}

/** `count` local midnights starting from the day that contains `from`. */
export function getLocalDayStarts(from: number, count: number): number[] {
  const firstDay = startOfLocalDay(from);
  return Array.from({ length: Math.max(0, Math.floor(count)) }, (_, index) =>
    addLocalDays(firstDay, index),
  );
}

/** Exclusive end of the bucket at `index`; the last bucket lasts one day. */
export function getDayEnd(dayStarts: readonly number[], index: number): number {
  return index + 1 < dayStarts.length
    ? dayStarts[index + 1]
    : addLocalDays(dayStarts[index], 1);
}
