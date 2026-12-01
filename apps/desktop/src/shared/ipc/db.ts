  import type {
    ActivityRecord,
    CreateActivityDto,
    CreateSessionDto,
    Paginated,
    SessionRecord,
    UpdateActivityDto,
    UpdateSessionDto,
  } from "shared/types";

  export interface DbApi {
    activities: {
      getAll: (page?: number) => Promise<Paginated<ActivityRecord>>;
      getById: (id: string) => Promise<ActivityRecord | null>;
      create: (dto: CreateActivityDto) => Promise<ActivityRecord>;
      update: (
        id: string,
        dto: UpdateActivityDto,
      ) => Promise<ActivityRecord | null>;
      delete: (id: string) => Promise<boolean>;
    };
    sessions: {
      getAll: (page?: number) => Promise<Paginated<SessionRecord>>;
      getActive: () => Promise<SessionRecord[]>;
      getById: (id: string) => Promise<SessionRecord | null>;
      create: (dto: CreateSessionDto) => Promise<SessionRecord>;
      update: (
        id: string,
        dto: UpdateSessionDto,
      ) => Promise<SessionRecord | null>;
      delete: (id: string) => Promise<boolean>;
    };
  }
