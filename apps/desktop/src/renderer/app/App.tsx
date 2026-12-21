import { Outlet } from "react-router-dom";
import { TopMenuBar } from "@/widgets/TopMenuBar";
import { SidebarMenu } from "@/widgets/SidebarMenu";
import { useSidebarMenu } from "@/widgets/SidebarMenu/model/useSidebarMenu";
import { useWindowState } from "@/shared/ipc/useWindowState";
import { CommandPalette } from "@/features/commandPalette";

import {Main, NotificationContainer} from './ui';

export function App() {
  const { isFullScreen } = useWindowState();
  const showSidebar = useSidebarMenu(isFullScreen);

  return (
    <>
      <CommandPalette />
      <Main.Layout>
        <Main.Header>
          {!isFullScreen && <TopMenuBar />}
        </Main.Header>
        <Main.Content>
          {showSidebar && <SidebarMenu />}
          <Outlet />
        </Main.Content>
        <NotificationContainer />
      </Main.Layout>
    </>
  )
}
