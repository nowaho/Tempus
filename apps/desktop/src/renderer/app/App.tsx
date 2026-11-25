import {Outlet, useLocation } from "react-router-dom";
import { TopMenuBar } from "@/widgets/TopMenuBar";
import { SidebarMenu } from "@/widgets/SidebarMenu";
import { useWindowState } from "@/shared/ipc/useWindowState";
import { ROUTES } from "@/shared/model/routes";

const sidebarPaths: readonly string[] = [
  ROUTES.OVERVIEW,
  ROUTES.SESSIONS,
  ROUTES.STATISTICS,
  ROUTES.ACTIVITIES,
  ROUTES.SETTINGS,
];

export function App() {
  const { pathname } = useLocation();
  const { isFullScreen } = useWindowState();

  const showSidebar = sidebarPaths.includes(pathname) && !isFullScreen;

  return (
    <div className="flex flex-col h-screen bg-(image:--bg-linear-main) bg-cover bg-center bg-no-repeat bg-fixed">
      <TopMenuBar isFullScreen={isFullScreen} />
      <div className="flex flex-row h-full gap-[17px] p-[17px] overflow-y-auto">
        {showSidebar && <SidebarMenu />}
        <Outlet />
      </div>
    </div>
  );
}
