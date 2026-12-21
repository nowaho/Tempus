import { useNavigate } from "react-router-dom";
import { useStartNow } from "@/features/focus/startFocusSession";
import { useSessionTimerControls } from "@/features/focus/sessionTimerControls";
import { windowMenu } from "@/shared/ipc/window";
import { useWindowState } from "@/shared/ipc/useWindowState";
import { showNotification } from "@/shared/model/notification";
import type { UiPreferences } from "@/shared/model/preferences";
import { ROUTES } from "@/shared/model/routes";
import { getPaletteCommands } from "./commands";

interface PaletteCommandHandlers {
  openCreateActivity: () => void;
  openCreateRecord: () => void;
}

export function usePaletteCommands(
  shortcuts: UiPreferences["shortcuts"],
  handlers: PaletteCommandHandlers,
) {
  const navigate = useNavigate();
  const startNow = useStartNow();
  const session = useSessionTimerControls();
  const { isFullScreen } = useWindowState();

  const toggleFullscreen = () => {
    void windowMenu.toggleFullscreen().catch(() => {
      showNotification({
        title: "Fullscreen unavailable",
        message: "Could not switch the window to fullscreen.",
        type: "error",
      });
    });
  };

  const openCreateActivity = () => {
    navigate(ROUTES.ACTIVITIES);
    handlers.openCreateActivity();
  };

  const openCreateRecord = () => {
    navigate(ROUTES.SESSIONS);
    handlers.openCreateRecord();
  };

  return getPaletteCommands({
    navigate,
    startNow,
    session,
    isFullScreen,
    toggleFullscreen,
    openCreateActivity,
    openCreateRecord,
    shortcuts,
  });
}
