import type {
  ActivityListQuery,
  ActivitySortField,
  CreateActivityDto,
  Paged,
  UpdateActivityDto,
} from "shared/types";
import type { Activity } from "../types";

export const activityApi = {
  getAll: async (
    query?: ActivityListQuery,
  ): Promise<Paged<Activity, ActivitySortField>> => {
    const result = await window.electron.db.activities.getAll(query);
    return result as Paged<Activity, ActivitySortField>;
  },
  getById: async (id: string): Promise<Activity | null> => {
    const record = await window.electron.db.activities.getById(id);
    return record as Activity | null;
  },
  create: async (dto: CreateActivityDto): Promise<Activity> => {
    const record = await window.electron.db.activities.create(dto);
    return record as Activity;
  },
  update: async (
    id: string,
    dto: UpdateActivityDto,
  ): Promise<Activity | null> => {
    const record = await window.electron.db.activities.update(id, dto);
    return record as Activity | null;
  },
  delete: (id: string): Promise<boolean> =>
    window.electron.db.activities.delete(id),
};
