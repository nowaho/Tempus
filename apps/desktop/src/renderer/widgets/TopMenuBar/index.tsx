import { TopMenuBarLayer } from "@/renderer/widgets/TopMenuBar/menuLayer.tsx";
import { MenuBth } from "@/renderer/widgets/TopMenuBar/MenuBth.tsx";

export function TopMenuBar() {
  return (
    <>
      <TopMenuBarLayer>
        <MenuBth
          onClick={() => window.electron.menu.minimize()}
          role={"minimize"}
        >
          &#8211;
        </MenuBth>
        <MenuBth
          onClick={() => window.electron.menu.toggleMaximize()}
          role={"toggleMaximize"}
        >
          &#9633;
        </MenuBth>
        <MenuBth onClick={() => window.electron.menu.close()} role={"close"}>
          &#10005;
        </MenuBth>
      </TopMenuBarLayer>
    </>
  );
}
