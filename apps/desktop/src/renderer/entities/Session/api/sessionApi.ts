import type { CreateSessionDto, UpdateSessionDto } from "shared/types";
import type { Session } from "../types";

export const sessionApi = {
  getAll: async (): Promise<Session[]> => {
    const records = await window.electron.db.sessions.getAll();
    return records as Session[];
  },
  getById: async (id: string): Promise<Session | null> => {
    const record = await window.electron.db.sessions.getById(id);
    return record as Session | null;
  },
  create: async (dto: CreateSessionDto): Promise<Session> => {
    const record = await window.electron.db.sessions.create(dto);
    return record as Session;
  },
  update: async (
    id: string,
    dto: UpdateSessionDto,
  ): Promise<Session | null> => {
    const record = await window.electron.db.sessions.update(id, dto);
    return record as Session | null;
  },
  delete: (id: string): Promise<boolean> =>
    window.electron.db.sessions.delete(id),
};
