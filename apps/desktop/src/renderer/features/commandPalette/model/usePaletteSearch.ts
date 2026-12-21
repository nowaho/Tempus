import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ActivityIcon, ClockIcon } from "lucide-react";
import { useActivities } from "@/entities/Activity";
import { selectSession, useSessions } from "@/entities/Session";
import { formatDate } from "@/shared/lib/utils/formatDate";
import { ROUTES } from "@/shared/model/routes";
import type { PaletteSection } from "./types";

const SEARCH_RESULT_LIMIT = 15;

function keywords(...values: Array<string | undefined>): string[] {
  return values.filter((value): value is string => Boolean(value));
}

/**
 * Builds palette sections from recent sessions and activities.
 * Used by the palette body, which only mounts while the dialog is open.
 */
export function usePaletteSearch(): PaletteSection[] {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { data: sessionsData } = useSessions({
    meta: { page: 1, perPage: SEARCH_RESULT_LIMIT },
  });
  const { data: activitiesData } = useActivities({
    meta: { page: 1, perPage: SEARCH_RESULT_LIMIT },
  });

  const sections: PaletteSection[] = [];
  const sessions = sessionsData?.items ?? [];

  if (sessions.length > 0) {
    sections.push({
      id: "sessions",
      title: "Sessions",
      items: sessions.map((session) => ({
        id: `session-${session.id}`,
        title: session.title || "Untitled session",
        icon: ClockIcon,
        keywords: keywords(
          session.activity?.name,
          session.description,
          "session",
        ),
        meta: formatDate(session.startedAt),
        run: () => {
          if (session.endedAt === null) {
            dispatch(selectSession(session.id));
            navigate(ROUTES.SESSIONS);
            return;
          }
          navigate(`${ROUTES.SESSIONS}#recent-sessions`);
        },
      })),
    });
  }

  const activities = activitiesData?.items ?? [];

  if (activities.length > 0) {
    sections.push({
      id: "activities",
      title: "Activities",
      items: activities.map((activity) => ({
        id: `activity-${activity.id}`,
        title: activity.name,
        icon: ActivityIcon,
        keywords: keywords(activity.description, "activity"),
        run: () => navigate(ROUTES.ACTIVITIES),
      })),
    });
  }

  return sections;
}
