export const sessionKeys = {
  all: ["sessions"] as const,
  lists: (page = 1) => [...sessionKeys.all, "list", page] as const,
  detail: (id: string) => [...sessionKeys.all, "detail", id] as const,
};