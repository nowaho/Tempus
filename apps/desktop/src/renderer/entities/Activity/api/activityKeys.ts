import type { ActivityListQuery } from "shared/types";

function listMetaKey(query?: ActivityListQuery) {
  return [
    query?.search ?? null,
    query?.meta?.page ?? null,
    query?.meta?.perPage ?? null,
    query?.meta?.range?.from ?? null,
    query?.meta?.range?.to ?? null,
    query?.meta?.sort
      ?.map((rule) => `${rule.field}:${rule.direction}`)
      .join(",") ?? null,
  ] as const;
}

export const activityKeys = {
  all: ["activities"] as const,
  lists: (query?: ActivityListQuery) =>
    [...activityKeys.all, "list", ...listMetaKey(query)] as const,
  detail: (id: string) => [...activityKeys.all, "detail", id] as const,
};
