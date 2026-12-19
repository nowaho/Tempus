import { useNavigate } from "react-router-dom";
import { useStartFocusSession } from "@/features/focus/startFocusSession";
import { usePreference } from "@/shared/model/preferences";
import { showNotification } from "@/shared/model/notification";
import { enterFullscreen } from "@/shared/ipc/window";
import { ROUTES } from "@/shared/model/routes";
import { getSidebarMenu, useNewRecord, useSidebarSize } from "./model";
import {
  MenuList,
  NewRecordDialog,
  SidebarMenuLayer,
  SidebarNavigationLayer,
  SidebarBrand,
  SidebarSizeToggle,
  SidebarFooter
} from "./ui";

export function SidebarMenu() {
  const { compact, toggleSize } = useSidebarSize();
  const startFocusSession = useStartFocusSession();
  const newRecord = useNewRecord();
  const navigate = useNavigate();
  const [startNowRoutesToSessions] = usePreference("fastStart", "routeToSessions");
  const [startNowFullscreen] = usePreference("fastStart", "fullscreen");

  const handleStartNow = () => {
    startFocusSession();
    if (startNowRoutesToSessions) navigate(ROUTES.SESSIONS);
    if (startNowFullscreen) {
      void enterFullscreen().catch(() => {
        showNotification({
          title: "Fullscreen unavailable",
          message: "Could not switch the window to fullscreen.",
          type: "error",
        });
      });
    }
  };

  const [main, tools, more] = getSidebarMenu({
    onStartNow: handleStartNow,
    onCreateRecord: newRecord.openDialog,
  });

  return (
    <>
      <SidebarMenuLayer compact={compact}>
        <SidebarBrand compact={compact} />
        <SidebarNavigationLayer>
          <MenuList {...main} compact={compact} />
          <MenuList {...tools} compact={compact} />
          <SidebarFooter>
            <MenuList {...more} compact={compact} divider />
            <SidebarSizeToggle compact={compact} onToggle={toggleSize} />
          </SidebarFooter>
        </SidebarNavigationLayer>
      </SidebarMenuLayer>
      <NewRecordDialog {...newRecord} />
    </>
  );
}
