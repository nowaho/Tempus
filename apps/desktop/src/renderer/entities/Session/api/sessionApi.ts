import type {
  CreateSessionDto,
  Paged,
  SessionListQuery,
  SessionSortField,
  UpdateSessionDto,
} from "shared/types";
import type { Session } from "../types";

export const sessionApi = {
  getAll: async (
    query?: SessionListQuery,
  ): Promise<Paged<Session, SessionSortField>> => {
    const result = await window.electron.db.sessions.getAll(query);
    return result as unknown as Paged<Session, SessionSortField>;
  },
  getActive: async (): Promise<Session[]> => {
    const records = await window.electron.db.sessions.getActive();
    return records as unknown as Session[];
  },
  getById: async (id: string): Promise<Session | null> => {
    const record = await window.electron.db.sessions.getById(id);
    return record as unknown as Session | null;
  },
  create: async (dto: CreateSessionDto): Promise<Session> => {
    const record = await window.electron.db.sessions.create(dto);
    return record as unknown as Session;
  },
  update: async (
    id: string,
    dto: UpdateSessionDto,
  ): Promise<Session | null> => {
    const record = await window.electron.db.sessions.update(id, dto);
    return record as unknown as Session | null;
  },
  delete: (id: string): Promise<boolean> =>
    window.electron.db.sessions.delete(id),
};
