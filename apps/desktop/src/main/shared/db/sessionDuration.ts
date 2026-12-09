/**
 * SQLite expression for the tracked focus duration of a completed session, in
 * milliseconds. Completed pauses and the final pause (when a session is stopped
 * while paused) are excluded from the result.
 *
 * `alias` must be the alias of the `sessions` table in the surrounding query,
 * and the query should only aggregate sessions whose `ended_at` is not null.
 */
export function sessionFocusMsSql(alias: string): string {
  const endedAt = `${alias}.ended_at`;
  const pausedAt = `${alias}.paused_at`;

  return `
    MAX(
      0,
      ${endedAt} - ${alias}.started_at - ${alias}.paused_duration
        - COALESCE(MAX(0, ${endedAt} - ${pausedAt}), 0)
    )
  `;
}
