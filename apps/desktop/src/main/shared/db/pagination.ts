import {
  DEFAULT_PER_PAGE,
  MAX_PER_PAGE,
  type MetaRange,
  type Paged,
  type QueryMeta,
  type ResultMeta,
  type SortRule,
} from "shared/types";

export function resolvePage(page?: number): number | undefined {
  if (typeof page !== "number" || !Number.isInteger(page) || page < 1) {
    return undefined;
  }
  return page;
}

export function resolvePerPage(perPage?: number): number {
  if (typeof perPage !== "number" || !Number.isInteger(perPage)) {
      return DEFAULT_PER_PAGE;
  }
  return Math.min(MAX_PER_PAGE, Math.max(1, perPage));
}

/**
 * Keeps only rules whose field is a known sort column and whose direction is
 * valid. Unknown fields never reach SQL.
 */
export function resolveSort<F extends string>(
  sort: SortRule<F>[] | undefined,
  columns: Record<F, string>,
): SortRule<F>[] {
  const list = Array.isArray(sort) ? sort : [];

  return list.filter(
    (rule) =>
      rule !== null &&
      typeof rule === "object" &&
      typeof rule.field === "string" &&
      rule.field in columns &&
      (rule.direction === "asc" || rule.direction === "desc"),
  );
}

export interface ResolvedMeta<F extends string> {
  page: number | undefined;
  perPage: number;
  sort: SortRule<F>[];
  range: MetaRange | undefined;
  limit: number | undefined;
  offset: number | undefined;
}

/**
 * Keeps only a valid range: finite numbers, and `from < to` when both are
 * present. A malformed range is ignored rather than rejected, so a bad IPC
 * payload cannot break the whole list.
 */
export function resolveRange(range?: MetaRange): MetaRange | undefined {
  if (!range || typeof range !== "object") {
    return undefined;
  }

  const from =
    typeof range.from === "number" && Number.isFinite(range.from)
      ? range.from
      : undefined;
  const to =
    typeof range.to === "number" && Number.isFinite(range.to)
      ? range.to
      : undefined;

  if (from === undefined && to === undefined) {
    return undefined;
  }
  if (from !== undefined && to !== undefined && from >= to) {
    return undefined;
  }

  return {
    ...(from !== undefined ? { from } : {}),
    ...(to !== undefined ? { to } : {}),
  };
}

/**
 * Normalizes request meta. A missing or invalid `page` means "return all
 * rows", which keeps the old `getAll()` behaviour.
 */
export function resolveMeta<F extends string>(
  meta: QueryMeta<F> | undefined,
  columns: Record<F, string>,
): ResolvedMeta<F> {
  const page = resolvePage(meta?.page);
  const perPage = resolvePerPage(meta?.perPage);

  return {
    page,
    perPage,
    sort: resolveSort(meta?.sort, columns),
    range: resolveRange(meta?.range),
    limit: page === undefined ? undefined : perPage,
    offset: page === undefined ? undefined : (page - 1) * perPage,
  };
}

/**
 * Builds an `ORDER BY` clause from whitelisted sort rules. `tiebreaker` is
 * always appended so pagination stays stable when values are equal.
 */
export function orderByClause<F extends string>(
  sort: SortRule<F>[],
  columns: Record<F, string>,
  fallback: string,
  tiebreaker: string,
): string {
  if (sort.length === 0) {
    return `ORDER BY ${fallback}, ${tiebreaker}`;
  }

  const parts = sort.map(
    (rule) =>
      `${columns[rule.field]} ${rule.direction === "asc" ? "ASC" : "DESC"}`,
  );

  return `ORDER BY ${parts.join(", ")}, ${tiebreaker}`;
}

export function paginatedResult<T, F extends string>(
  resolved: ResolvedMeta<F>,
  total: number,
  items: T[],
): Paged<T, F> {
  const meta: ResultMeta<F> = {
    page: resolved.page ?? 1,
    perPage: resolved.perPage,
    total,
    totalPages: total === 0 ? 0 : Math.ceil(total / resolved.perPage),
    sort: resolved.sort,
    ...(resolved.range !== undefined ? { range: resolved.range } : {}),
  };

  return { items, meta };
}
