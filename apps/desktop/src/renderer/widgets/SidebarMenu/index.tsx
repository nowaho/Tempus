import { useSidebarSize, sidebarMenu } from "./model";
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
  const [main, tools, more] = sidebarMenu;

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
