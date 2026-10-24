import {Outlet} from "react-router-dom";
import { TopMenuBar } from "@ren/widgets/TopMenuBar";
import { SidebarMenu } from "@ren/widgets/SidebarMenu";

export function App() {
  return (
    <div className="flex flex-col h-screen ">
      <TopMenuBar />
      <div className="flex flex-row h-full ">
        <SidebarMenu />
        <Outlet />
      </div>
    </div>
  );
}
