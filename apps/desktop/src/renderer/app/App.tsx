import {Outlet} from "react-router-dom";
import { TopMenuBar } from "@ren/widgets/TopMenuBar";
import { SidebarMenu } from "@ren/widgets/SidebarMenu";

export function App() {
  return (
    <div className="flex flex-col h-screen bg-(image:--bg-linear-main) bg-cover bg-center bg-no-repeat bg-fixed">
      <TopMenuBar />
      <div className="flex flex-row h-full gap-[17px] p-[17px] overflow-y-auto">
        <SidebarMenu />
        <Outlet />
      </div>
    </div>
  );
}
