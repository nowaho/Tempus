import { useNavigate } from "react-router-dom";
import { useStartFocusSession } from "@ren/features/focus/startFocusSession";
import { ROUTES } from "@ren/shared/model/routes";
import { useSidebarSize, getSidebarMenu } from "./model";
import {
  MenuList,
  SidebarMenuLayer,
  SidebarNavigationLayer,
  SidebarBrand,
  SidebarSizeToggle,
  SidebarFooter
} from "./ui";

export function SidebarMenu() {
  const { compact, toggleSize } = useSidebarSize();
  const startFocusSession = useStartFocusSession();
  const navigate = useNavigate();
  const [main, tools, more] = getSidebarMenu(() => {
    startFocusSession();
    navigate(ROUTES.OVERVIEW);
  });

  return (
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
  );
}
