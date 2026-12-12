import { z } from "zod";
import type { CreateSessionDto } from "shared/types";
import {
  formatSessionStart,
  parseLocalDateTime,
} from "@/shared/lib/utils/datetime";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const TIME_PATTERN = /^(?:[01]\d|2[0-3]):[0-5]\d$/;

export const newRecordSchema = z
  .object({
    activityId: z.string(),
    title: z.string().trim(),
    description: z.string().trim(),
    startDate: z.string().regex(DATE_PATTERN, "Enter a valid start date."),
    startTime: z.string().regex(TIME_PATTERN, "Enter a valid start time."),
    endDate: z.string().regex(DATE_PATTERN, "Enter a valid end date."),
    endTime: z.string().regex(TIME_PATTERN, "Enter a valid end time."),
  })
  .transform((values, ctx): CreateSessionDto => {
    const startedAt = parseLocalDateTime(values.startDate, values.startTime);
    const endedAt = parseLocalDateTime(values.endDate, values.endTime);
    const startFields = formatSessionStart(startedAt);
    const endFields = formatSessionStart(endedAt);

    if (!Number.isFinite(startedAt) || startFields.startDate !== values.startDate) {
      ctx.addIssue({
        code: "custom",
        path: ["startDate"],
        message: "Enter a valid start date.",
      });
      return z.NEVER;
    }

    if (startFields.startTime !== values.startTime) {
      ctx.addIssue({
        code: "custom",
        path: ["startTime"],
        message: "Enter a valid start time.",
      });
      return z.NEVER;
    }

    if (!Number.isFinite(endedAt) || endFields.startDate !== values.endDate) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "Enter a valid end date.",
      });
      return z.NEVER;
    }

    if (endFields.startTime !== values.endTime) {
      ctx.addIssue({
        code: "custom",
        path: ["endTime"],
        message: "Enter a valid end time.",
      });
      return z.NEVER;
    }

    if (endedAt <= startedAt) {
      ctx.addIssue({
        code: "custom",
        path: ["endTime"],
        message: "End must be after start.",
      });
      return z.NEVER;
    }

    if (endedAt > Date.now()) {
      ctx.addIssue({
        code: "custom",
        path: ["endTime"],
        message: "End time cannot be in the future.",
      });
      return z.NEVER;
    }

    return {
      activityId: values.activityId || null,
      title: values.title || "Untitled record",
      description: values.description || undefined,
      startedAt,
      endedAt,
      pausedDuration: 0,
      pausedAt: null,
    };
  });

export type NewRecordInput = z.input<typeof newRecordSchema>;
export type NewRecordValues = z.output<typeof newRecordSchema>;

/** Defaults for a one-hour record that ends right now. */
export function getNewRecordDefaults(): NewRecordInput {
  const now = Date.now();
  const start = formatSessionStart(now - 60 * 60 * 1000);
  const end = formatSessionStart(now);

  return {
    activityId: "",
    title: "",
    description: "",
    startDate: start.startDate,
    startTime: start.startTime,
    endDate: end.startDate,
    endTime: end.startTime,
  };
}
