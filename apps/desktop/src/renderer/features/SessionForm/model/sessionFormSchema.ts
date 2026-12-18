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
      endDate:
        session && session.endedAt !== null
          ? z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid date.")
          : z.string().optional(),
      endTime:
        session && session.endedAt !== null
          ? z
              .string()
              .regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/, "Enter a valid time.")
          : z.string().optional(),
    })
    .transform(
      (
        {
          activityId,
          title,
          description,
          startDate,
          startTime,
          endDate,
          endTime,
        },
        ctx,
      ) => {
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
        if (!session) {
          return { ...details, startedAt: undefined, endedAt: undefined };
        }

        const currentStart = formatSessionStart(session.startedAt);
        const startChanged =
          startDate !== currentStart.startDate ||
          startTime !== currentStart.startTime;
        let startedAt = session.startedAt;
        if (startChanged) {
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
        }

        let endedAt = session.endedAt;
        if (session.endedAt !== null) {
          let nextEnd = session.endedAt;
          const currentEnd = formatSessionStart(session.endedAt);
          if (
            endDate !== currentEnd.startDate ||
            endTime !== currentEnd.startTime
          ) {
            nextEnd = parseLocalDateTime(endDate ?? "", endTime ?? "");
            if (
              !Number.isFinite(nextEnd) ||
              formatSessionStart(nextEnd).startDate !== endDate
            ) {
              ctx.addIssue({
                code: "custom",
                path: ["endDate"],
                message: "Enter a valid date.",
              });
              return z.NEVER;
            }
            if (formatSessionStart(nextEnd).startTime !== endTime) {
              ctx.addIssue({
                code: "custom",
                path: ["endTime"],
                message: "Enter a valid time.",
              });
              return z.NEVER;
            }
          }

          if (nextEnd <= startedAt) {
            ctx.addIssue({
              code: "custom",
              path: ["endTime"],
              message: "End time must be after start time.",
            });
            return z.NEVER;
          }
          if (nextEnd > Date.now()) {
            ctx.addIssue({
              code: "custom",
              path: ["endTime"],
              message: "End time cannot be in the future.",
            });
            return z.NEVER;
          }
          endedAt = nextEnd;
        }

        if (startChanged) {
          const focusEnd =
            endedAt ?? getOpenSessionPause(session)?.startedAt ?? Date.now();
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

        return { ...details, startedAt, endedAt };
      },
    );
}

type SessionFormSchema = ReturnType<typeof createSessionFormSchema>;
export type SessionFormInput = z.input<SessionFormSchema>;
export type SessionFormValues = z.output<SessionFormSchema>;
