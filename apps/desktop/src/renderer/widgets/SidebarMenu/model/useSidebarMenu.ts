import { matchPath, useLocation } from "react-router-dom";
import { ROUTES } from "@/shared/model/routes";
import { usePreference } from "@/shared/model/preferences";

// Routes such as the not-found page use the app layout without a sidebar.
const allowedSidebarPaths = [
  ROUTES.OVERVIEW,
  ROUTES.SESSIONS,
  ROUTES.STATISTICS,
  ROUTES.ACTIVITIES,
  ROUTES.SETTINGS,
];

export function useSidebarMenu(isFullScreen: boolean) {
  const { pathname } = useLocation();
  const [showSidebarInSessionsFullscreen] = usePreference(
    "sessions",
    "showSidebarInSessionsFullscreen",
  );

  const isSidebarInAllowedPaths = allowedSidebarPaths.some((path) => matchPath(path, pathname));
  const isSessionsFullscreen = isFullScreen && Boolean(matchPath(ROUTES.SESSIONS, pathname));

  return isSidebarInAllowedPaths && (!isSessionsFullscreen || showSidebarInSessionsFullscreen);
}
