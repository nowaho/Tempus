import { Outlet } from "react-router-dom";
import { TopMenuBar } from "@/widgets/TopMenuBar";
import { SidebarMenu } from "@/widgets/SidebarMenu";
import { useSidebarMenu } from "@/widgets/SidebarMenu/model/useSidebarMenu";
import { useWindowState } from "@/shared/ipc/useWindowState";
import { NotificationContainer } from "./NotificationContainer";

export function App() {
  const { isFullScreen } = useWindowState();
  const showSidebar = useSidebarMenu(isFullScreen);

  return (
    <div className="flex flex-col h-screen bg-(image:--bg-linear-main) bg-cover bg-center bg-no-repeat bg-fixed">
      {!isFullScreen && <TopMenuBar />}
      <div className="flex flex-row h-full gap-[17px] p-[17px] overflow-y-auto">
        {showSidebar && <SidebarMenu />}
        <Outlet />
      </div>
      <NotificationContainer />
    </div>
  );
}
