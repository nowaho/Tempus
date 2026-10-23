import {Outlet} from "react-router-dom";
import { TopMenuBar } from "@ren/widgets/TopMenuBar";
import { SidebarMenu } from "@ren/widgets/SidebarMenu";

export function App() {
  return (
    <>
      <TopMenuBar />
      <div>
        <SidebarMenu/>
        <Outlet/>
      </div>
    </>
  );
}
