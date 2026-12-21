import { useNavigate } from "react-router-dom";
import { enterFullscreen } from "@/shared/ipc/window";
import { showNotification } from "@/shared/model/notification";
import { usePreference } from "@/shared/model/preferences";
import { ROUTES } from "@/shared/model/routes";
import { useStartFocusSession } from "./useStartFocusSession";

/** Starts a focus session and applies the fast-start preferences. */
export function useStartNow() {
  const navigate = useNavigate();
  const startFocusSession = useStartFocusSession();
  const [routeToSessions] = usePreference("fastStart", "routeToSessions");
  const [fullscreen] = usePreference("fastStart", "fullscreen");

  return () => {
    startFocusSession();
    if (routeToSessions) navigate(ROUTES.SESSIONS);
    if (fullscreen) {
      void enterFullscreen().catch(() => {
        showNotification({
          title: "Fullscreen unavailable",
          message: "Could not switch the window to fullscreen.",
          type: "error",
        });
      });
    }
  };
}
