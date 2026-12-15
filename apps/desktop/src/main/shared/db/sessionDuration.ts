/**
 * SQLite expression for the tracked focus duration of a completed session, in
 * milliseconds. Completed pauses and the final pause (when a session is stopped
 * while paused) are excluded from the result.
 *
 * `session_pauses` is the single source of truth for pauses, so the expression
 * subtracts the session time covered by its pause intervals. Pauses are clipped
 * to the session bounds.
 *
 * `alias` must be the alias of the `sessions` table in the surrounding query,
 * and the query should only aggregate sessions whose `ended_at` is not null.
 */
export function sessionFocusMsSql(alias: string): string {
  const startedAt = `${alias}.started_at`;
  const endedAt = `${alias}.ended_at`;

  return `
    MAX(
      0,
      ${endedAt} - ${startedAt} - COALESCE((
        SELECT SUM(
          MAX(
            0,
            MIN(COALESCE(p.ended_at, ${endedAt}), ${endedAt})
              - MAX(p.started_at, ${startedAt})
          )
        )
        FROM session_pauses AS p
        WHERE p.session_id = ${alias}.id
      ), 0)
    )
  `;
}
