export const activityKeys = {
  all: ["activities"] as const,
  lists: (page = 1) => [...activityKeys.all, "list", page] as const,
  detail: (id: string) => [...activityKeys.all, "detail", id] as const,
};