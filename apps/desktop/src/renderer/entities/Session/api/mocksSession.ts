import { mockActivities } from "@ren/entities/Activity";
import type { Session } from "../types";

export const mockSessions: Session[] = [
  {
    id: "session-1",
    activity: mockActivities[0],
    description: "Implement the sessions page",
    startedAt: Date.parse("2026-11-06T09:00:00+01:00"),
    pausedAt: null,
    endedAt: Date.parse("2026-11-06T10:30:00+01:00"),
    pausedDuration: 10 * 60 * 1000,
  },
  {
    id: "session-2",
    activity: mockActivities[1],
    description: "Read a chapter about application architecture",
    startedAt: Date.parse("2026-11-06T11:00:00+01:00"),
    pausedAt: null,
    endedAt: Date.parse("2026-11-06T11:45:00+01:00"),
    pausedDuration: 0,
  },
  {
    id: "session-3",
    activity: mockActivities[3],
    description: "Design activity cards",
    startedAt: Date.parse("2026-11-05T14:00:00+01:00"),
    pausedAt: null,
    endedAt: Date.parse("2026-11-05T15:15:00+01:00"),
    pausedDuration: 5 * 60 * 1000,
  },
  {
    id: "session-4",
    activity: mockActivities[2],
    description: "Afternoon workout",
    startedAt: Date.parse("2026-11-05T17:00:00+01:00"),
    pausedAt: null,
    endedAt: Date.parse("2026-11-05T17:40:00+01:00"),
    pausedDuration: 0,
  },
  {
    id: "session-5",
    activity: mockActivities[4],
    description: "Write project documentation",
    startedAt: Date.parse("2026-11-04T10:00:00+01:00"),
    pausedAt: null,
    endedAt: Date.parse("2026-11-04T11:00:00+01:00"),
    pausedDuration: 10 * 60 * 1000,
  },
  {
    id: "session-6",
    activity: null,
    description: undefined,
    startedAt: Date.parse("2026-11-04T13:00:00+01:00"),
    pausedAt: null,
    endedAt: Date.parse("2026-11-04T13:25:00+01:00"),
    pausedDuration: 0,
  },
];
