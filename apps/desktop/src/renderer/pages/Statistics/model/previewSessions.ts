import type { Session } from "@/entities/Session";

export function createTimelinePreviewSessions(now = Date.now()): Session[] {
  const hour = 60 * 60 * 1000;
  const base = { pauses: [] };
  return [
    {
      ...base,
      id: "timeline-focus",
      activity: { id: "preview-coding", name: "Coding", icon: "Lightning", color: "#3B82F6" },
      title: "Timeline widget",
      description: "Building the timeline widget",
      startedAt: now - 4 * hour,
      endedAt: now - 2 * hour,
    },
    {
      ...base,
      id: "timeline-overlap",
      activity: { id: "preview-design", name: "Design", icon: "Clock", color: "#A855F7" },
      title: "Layout review",
      description: "Reviewing the layout",
      startedAt: now - 3 * hour,
      endedAt: now - 1.5 * hour,
    },
    {
      ...base,
      id: "timeline-no-activity",
      activity: null,
      title: "Uncategorized session",
      description: "Session without an activity",
      startedAt: now - 1.25 * hour,
      endedAt: now - 0.75 * hour,
    },
    {
      ...base,
      id: "timeline-running",
      activity: { id: "preview-coding", name: "Coding", icon: "Lightning", color: "#3B82F6" },
      title: "Ongoing focus",
      description: "Current session",
      startedAt: now - 0.5 * hour,
      endedAt: null,
    },
  ];
}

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
