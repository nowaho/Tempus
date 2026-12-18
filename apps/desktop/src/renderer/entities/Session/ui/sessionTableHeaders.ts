export type SessionTableVariant = "long" | "short";

export const SESSION_TABLE_HEADERS = {
  long: ["Activity", "Title", "Description", "Session period", "Session time"],
  short: ["Activity", "End Session", "Session time"],
} satisfies Record<SessionTableVariant, readonly string[]>;
