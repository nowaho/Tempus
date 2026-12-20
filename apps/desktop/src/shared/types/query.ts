export type SortDirection = "asc" | "desc";

/** Одно правило сортировки списка. */
export interface SortRule<F extends string = string> {
  field: F;
  direction: SortDirection;
}

// TODO(weekly-statistic): постранично листать недели через `range`, чтобы
// виджет запрашивал сессии только за выбранную неделю.
/**
 * Диапазон дат в epoch ms. `from` включительно, `to` исключительно.
 * Для сессий фильтр идёт по пересечению с интервалом сессии, для
 * активностей — по `createdAt`.
 */
export interface MetaRange {
  from?: number;
  to?: number;
}

/** Входные метаданные списка: пагинация, сортировка и диапазон дат. */
export interface QueryMeta<F extends string = string> {
  /** 1-based номер страницы. Без номера список вернётся целиком. */
  page?: number;
  /** Размер страницы. Работает только вместе с `page`. */
  perPage?: number;
  /** Правила сортировки по порядку; неизвестные поля отбрасываются. */
  sort?: SortRule<F>[];
  /** Диапазон дат; некорректные границы отбрасываются. */
  range?: MetaRange;
}

/** Выходные метаданные результата. */
export interface ResultMeta<F extends string = string> {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  /** Фактически применённая сортировка. */
  sort: SortRule<F>[];
  /** Фактически применённый диапазон дат, если он был задан. */
  range?: MetaRange;
}

export interface Paged<T, F extends string = string> {
  items: T[];
  meta: ResultMeta<F>;
}

export type SessionSortField =
  | "startedAt"
  | "endedAt"
  | "title"
  | "description"
  | "activity"
  | "duration";

export type ActivitySortField =
  | "name"
  | "createdAt"
  | "plannedMinutes"
  | "totalMinutes";

export interface SessionListQuery {
  meta?: QueryMeta<SessionSortField>;
}

export interface ActivityListQuery {
  /** Case-insensitive text search over activity name and description. */
  search?: string;
  meta?: QueryMeta<ActivitySortField>;
}

export const DEFAULT_PER_PAGE = 15;
export const MAX_PER_PAGE = 100;
