import {Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { TopMenuBar } from "@ren/widgets/TopMenuBar";
import { SidebarMenu } from "@ren/widgets/SidebarMenu";
import { ROUTES } from "@ren/shared/model/routes";

const sidebarPaths: readonly string[] = [
  ROUTES.OVERVIEW,
  ROUTES.SESSIONS,
  ROUTES.STATISTICS,
  ROUTES.ACTIVITIES,
  ROUTES.SETTINGS,
];

export function App() {
  const { pathname } = useLocation();
  const [isFullscreen, setIsFullscreen] = useState(!!document.fullscreenElement);

  useEffect(() => {
    const sync = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  const showSidebar = sidebarPaths.includes(pathname) && !isFullscreen;

  return (
    <div className="flex flex-col h-screen bg-(image:--bg-linear-main) bg-cover bg-center bg-no-repeat bg-fixed">
      <TopMenuBar />
      <div className="flex flex-row h-full gap-[17px] p-[17px] overflow-y-auto">
        {showSidebar && <SidebarMenu />}
        <Outlet />
      </div>
    </div>
  );
}
