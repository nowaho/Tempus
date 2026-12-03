import { PAGE_SIZE, type Paginated, type Pages } from "shared/types";

export function resolvePage(page?: number): number | undefined {
  if (typeof page !== "number" || !Number.isInteger(page) || page < 1) {
    return undefined;
  }
  return page;
}

export function pageBounds(page?: number): { page: number | undefined; limit: number | undefined; offset: number | undefined } {
  const current = resolvePage(page);
  if (current === undefined) {
    return {
      page: undefined,
      limit: undefined,
      offset: undefined,
    };
  }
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
    page: current || 1,
    perPage: PAGE_SIZE,
    total,
    totalPages: total === 0 ? 0 : Math.ceil(total / PAGE_SIZE),
  };
  return { items: data, pages };
}
