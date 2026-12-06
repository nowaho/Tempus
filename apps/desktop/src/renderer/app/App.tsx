import { Outlet } from "react-router-dom";
import { TopMenuBar } from "@/widgets/TopMenuBar";
import { SidebarMenu } from "@/widgets/SidebarMenu";
import { useSidebarMenu } from "@/widgets/SidebarMenu/model/useSidebarMenu";
import { useWindowState } from "@/shared/ipc/useWindowState";

import {Main, NotificationContainer} from './ui';
import { SyncProviders } from "@/app/providers/sync";

export function App() {
  const { isFullScreen } = useWindowState();
  const showSidebar = useSidebarMenu(isFullScreen);

  return (
    <>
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
      <SyncProviders/>
    </>
  )
}