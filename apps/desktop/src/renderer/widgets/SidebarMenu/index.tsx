import { useNavigate } from "react-router-dom";
import { useStartFocusSession } from "@/features/focus/startFocusSession";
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
  const [main, tools, more] = getSidebarMenu({
    onStartNow: () => {
      startFocusSession();
      navigate(ROUTES.SESSIONS);
    },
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
