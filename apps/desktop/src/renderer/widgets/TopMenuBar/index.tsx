import {
  type MenuBtnProps,
  TopMenuBarLayer,
  MenuTitle,
  ListControls,
} from "./ui";
import desktopIcon from "/desktopIcon.png?url"
import { windowMenu } from "@/shared/ipc/window";
import { useWindowState } from "./model/useWindowState";

const controls: MenuBtnProps[] = [
  {
    role: "minimize",
    onClick: () => windowMenu.minimize(),
    children: <>&#8211;</>,
    label: "Minimize"
  },
  {
    role: "toggleMaximize",
    onClick: () => windowMenu.toggleMaximize(),
    children: <>&#9633;</>,
    label: "toggleMaximize"
  },
  {
    role: "close",
    onClick: () => windowMenu.close(),
    children: <>&#10005;</>,
    label: "Close"
  },
];

export function TopMenuBar() {
  const { isFullScreen } = useWindowState();

  return (
    <>
      <TopMenuBarLayer isFullScreen={isFullScreen}>
        <MenuTitle
          image={{ src: desktopIcon, alt: "", height: 20, width: 20 }}
          title="Tempus"
        />
        <ListControls controls={controls} />
      </TopMenuBarLayer>
    </>
  );
}
