import type { SessionSortField, SortDirection } from "shared/types";

export interface SessionSortOption {
  value: SessionSortField;
  label: string;
}

export const SESSION_SORT_OPTIONS: SessionSortOption[] = [
  { value: "startedAt", label: "By started" },
  { value: "activity", label: "By activity" },
  { value: "title", label: "By title" },
  { value: "description", label: "By description" },
];

export interface SessionSortState {
  field: SessionSortField;
  direction: SortDirection;
}

export const DEFAULT_SESSION_SORT_STATE: SessionSortState = {
  field: "startedAt",
  direction: "desc",
};
