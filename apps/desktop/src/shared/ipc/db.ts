import type {
  ActivityListQuery,
  ActivityRecord,
  ActivitySortField,
  CreateActivityDto,
  CreateSessionDto,
  Paged,
  SessionListQuery,
  SessionRecord,
  SessionSortField,
  UpdateActivityDto,
  UpdateSessionDto,
} from "shared/types";

export const DB_CHANNELS = {
  activities: {
    getAll: "db:activities:getAll",
    getById: "db:activities:getById",
    create: "db:activities:create",
    update: "db:activities:update",
    delete: "db:activities:delete",
    changed: "db:activities:changed",
  },
  sessions: {
    getAll: "db:sessions:getAll",
    getActive: "db:sessions:getActive",
    getById: "db:sessions:getById",
    create: "db:sessions:create",
    update: "db:sessions:update",
    delete: "db:sessions:delete",
    changed: "db:sessions:changed",
  },
  pauses: {
    changed: "db:pauses:changed",
  },
} as const;

export type DbChannel =
  (typeof DB_CHANNELS)[keyof typeof DB_CHANNELS][keyof (typeof DB_CHANNELS)[keyof typeof DB_CHANNELS]];

export interface DbApi {
  activities: {
    getAll: (
      query?: ActivityListQuery,
    ) => Promise<Paged<ActivityRecord, ActivitySortField>>;
    getById: (id: string) => Promise<ActivityRecord | null>;
    create: (dto: CreateActivityDto) => Promise<ActivityRecord>;
    update: (
      id: string,
      dto: UpdateActivityDto,
    ) => Promise<ActivityRecord | null>;
    delete: (id: string) => Promise<boolean>;
    onChange: (callback: (record: ActivityRecord) => void) => () => void;
  };
  sessions: {
    getAll: (
      query?: SessionListQuery,
    ) => Promise<Paged<SessionRecord, SessionSortField>>;
    getActive: () => Promise<SessionRecord[]>;
    getById: (id: string) => Promise<SessionRecord | null>;
    create: (dto: CreateSessionDto) => Promise<SessionRecord>;
    update: (
      id: string,
      dto: UpdateSessionDto,
    ) => Promise<SessionRecord | null>;
    delete: (id: string) => Promise<boolean>;
    onChange: (callback: (record: SessionRecord) => void) => () => void;
  };
  pauses: {
    onChange: (callback: (record: SessionRecord) => void) => () => void;
  };
}
