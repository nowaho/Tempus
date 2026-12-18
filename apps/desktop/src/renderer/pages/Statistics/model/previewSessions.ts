import type { Session } from "@/entities/Session";

export const sessionTablePreviewSessions: Session[] = [
  {
    id: "preview-session",
    activity: null,
    title: "Focus session",
    description: "Example focus session",
    startedAt: new Date("2026-11-06T09:00:00").getTime(),
    endedAt: new Date("2026-11-06T10:30:00").getTime(),
    pauses: [
      {
        id: "preview-pause",
        sessionId: "preview-session",
        startedAt: new Date("2026-11-06T09:15:00").getTime(),
        endedAt: new Date("2026-11-06T09:25:00").getTime(),
      },
    ],
  },
];
