import { z } from "zod";
import { getOpenSessionPause, getSessionPausedMs, type Session } from "@/entities/Session";
import {
  formatSessionStart,
  parseLocalDateTime,
} from "@/shared/lib/utils/datetime";

export function createSessionFormSchema(
  session: Session | null,
  activities: readonly NonNullable<Session["activity"]>[],
) {
  return z
    .object({
      activityId: z.string(),
      title: z.string(),
      description: z.string(),
      startDate: session
        ? z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid date.")
        : z.string().optional(),
      startTime: session
        ? z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/, "Enter a valid time.")
        : z.string().optional(),
    })
    .transform(
      ({ activityId, title, description, startDate, startTime }, ctx) => {
        const activity = activityId
          ? activities.find(({ id }) => id === activityId)
          : null;
        if (activity === undefined) {
          ctx.addIssue({
            code: "custom",
            path: ["activityId"],
            message: "Select an available activity.",
          });
          return z.NEVER;
        }

        const details = { activity, title, description };
        if (!session) return { ...details, startedAt: undefined };

        const currentStart = formatSessionStart(session.startedAt);
        let startedAt = session.startedAt;
        if (
          startDate !== currentStart.startDate ||
          startTime !== currentStart.startTime
        ) {
          startedAt = parseLocalDateTime(startDate ?? "", startTime ?? "");
          if (
            !Number.isFinite(startedAt) ||
            formatSessionStart(startedAt).startDate !== startDate
          ) {
            ctx.addIssue({
              code: "custom",
              path: ["startDate"],
              message: "Enter a valid date.",
            });
            return z.NEVER;
          }

          const focusEnd =
            session.endedAt ??
            getOpenSessionPause(session)?.startedAt ??
            Date.now();
          const latestStart = focusEnd - getSessionPausedMs(session, focusEnd);
          if (
            formatSessionStart(startedAt).startTime !== startTime ||
            startedAt > latestStart
          ) {
            ctx.addIssue({
              code: "custom",
              path: ["startTime"],
              message: "Enter a valid start time for this session.",
            });
            return z.NEVER;
          }
        }

        return { ...details, startedAt };
      },
    );
}

type SessionFormSchema = ReturnType<typeof createSessionFormSchema>;
export type SessionFormInput = z.input<SessionFormSchema>;
export type SessionFormValues = z.output<SessionFormSchema>;
