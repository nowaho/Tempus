import { z } from "zod";
import type { Session } from "@ren/entities/Session";

export function formatSessionStart(timestamp: number) {
  const date = new Date(timestamp);
  const pad = (value: number) => String(value).padStart(2, "0");

  return {
    startDate: `${String(date.getFullYear()).padStart(4, "0")}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
    startTime: `${pad(date.getHours())}:${pad(date.getMinutes())}`,
  };
}

export function createFullFocusFormSchema(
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
          startedAt = Date.parse(`${startDate}T${startTime}`);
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

          const latestStart =
            (session.pausedAt ?? Date.now()) - session.pausedDuration;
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

type FullFocusFormSchema = ReturnType<typeof createFullFocusFormSchema>;
export type FullFocusFormInput = z.input<FullFocusFormSchema>;
export type FullFocusFormValues = z.output<FullFocusFormSchema>;
