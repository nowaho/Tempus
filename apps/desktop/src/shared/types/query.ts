export type SortDirection = "asc" | "desc";

/** Одно правило сортировки списка. */
export interface SortRule<F extends string = string> {
  field: F;
  direction: SortDirection;
}

/** Входные метаданные списка: пагинация и сортировка. */
export interface QueryMeta<F extends string = string> {
  /** 1-based номер страницы. Без номера список вернётся целиком. */
  page?: number;
  /** Размер страницы. Работает только вместе с `page`. */
  perPage?: number;
  /** Правила сортировки по порядку; неизвестные поля отбрасываются. */
  sort?: SortRule<F>[];
}

/** Выходные метаданные результата. */
export interface ResultMeta<F extends string = string> {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  /** Фактически применённая сортировка. */
  sort: SortRule<F>[];
}

export interface Paged<T, F extends string = string> {
  items: T[];
  meta: ResultMeta<F>;
}

export type SessionSortField =
  | "startedAt"
  | "endedAt"
  | "title"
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
  meta?: QueryMeta<ActivitySortField>;
}

export const DEFAULT_PER_PAGE = 15;
export const MAX_PER_PAGE = 100;
