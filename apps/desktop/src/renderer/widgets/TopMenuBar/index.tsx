import {
  type MenuBtnProps,
  TopMenuBarLayer,
  MenuTitle,
  ListControls,
} from "./ui";
import desktopIcon from "@ren/assets/desktopIcon.png?url";
import { useWindowState } from "@ren/shared/hooks/useWindowState";

const controls: MenuBtnProps[] = [
  {
    role: "minimize",
    onClick: () => window.electron.menu.minimize(),
    children: <>&#8211;</>,
    label: "Minimize"
  },
  {
    role: "toggleMaximize",
    onClick: () => window.electron.menu.toggleMaximize(),
    children: <>&#9633;</>,
    label: "toggleMaximize"
  },
  {
    role: "close",
    onClick: () => window.electron.menu.close(),
    children: <>&#10005;</>,
    label: "Close"
  },
];

export function TopMenuBar() {
  const { isFullScreen } = useWindowState();

  return (
    <>
      <TopMenuBarLayer isFullScreen={isFullScreen}>
        <MenuTitle imgUrl={desktopIcon} altText="" title="Tempus" />
        <ListControls controls={controls} />
      </TopMenuBarLayer>
    </>
  );
}
