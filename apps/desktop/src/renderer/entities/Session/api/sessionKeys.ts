import type { SessionListQuery } from "shared/types";

function listMetaKey(query?: SessionListQuery) {
  return [
    query?.meta?.page ?? null,
    query?.meta?.perPage ?? null,
    query?.meta?.range?.from ?? null,
    query?.meta?.range?.to ?? null,
    query?.meta?.sort
      ?.map((rule) => `${rule.field}:${rule.direction}`)
      .join(",") ?? null,
  ] as const;
}

export const sessionKeys = {
  all: ["sessions"] as const,
  lists: (query?: SessionListQuery) =>
    [...sessionKeys.all, "list", ...listMetaKey(query)] as const,
  active: () => [...sessionKeys.all, "active"] as const,
  detail: (id: string) => [...sessionKeys.all, "detail", id] as const,
};
