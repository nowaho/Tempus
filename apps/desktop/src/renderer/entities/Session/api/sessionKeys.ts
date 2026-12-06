export const sessionKeys = {
  all: ["sessions"] as const,
  lists: (page = 0) => [...sessionKeys.all, "list", page] as const,
  detail: (id: string) => [...sessionKeys.all, "detail", id] as const,
};