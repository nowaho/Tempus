import { useStartNow } from "@/features/focus/startFocusSession";
import { useNewRecord, NewRecordDialog } from "@/features/SessionRecord";
import { getSidebarMenu, useSidebarSize } from "./model";
import {
  MenuList,
  SidebarMenuLayer,
  SidebarNavigationLayer,
  SidebarBrand,
  SidebarSizeToggle,
  SidebarFooter,
} from "./ui";

export function SidebarMenu() {
  const { compact, toggleSize } = useSidebarSize();
  const startNow = useStartNow();
  const newRecord = useNewRecord();

  const [main, tools, more] = getSidebarMenu({
    onStartNow: startNow,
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
