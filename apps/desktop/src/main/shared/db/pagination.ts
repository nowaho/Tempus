import { PAGE_SIZE, type Paginated, type Pages } from "shared/types";

export function resolvePage(page?: number): number {
  if (typeof page !== "number" || !Number.isInteger(page) || page < 1) {
    return 1;
  }
  return page;
}

export function pageBounds(page?: number): {
  page: number;
  limit: number;
  offset: number;
} {
  const current = resolvePage(page);
  return {
    page: current,
    limit: PAGE_SIZE,
    offset: (current - 1) * PAGE_SIZE,
  };
}

export function paginatedResult<T>(
  page: number | undefined,
  total: number,
  data: T[],
): Paginated<T> {
  const current = resolvePage(page);
  const pages: Pages = {
    page: current,
    perPage: PAGE_SIZE,
    total,
    totalPages: total === 0 ? 0 : Math.ceil(total / PAGE_SIZE),
  };
  return { data, pages };
}
