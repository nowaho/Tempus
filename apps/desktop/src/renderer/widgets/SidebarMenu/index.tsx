import {
  SidebarMenuLayer,
  SidebarNavigationLayer,
  SidebarLogoImg,
  MenuList,
  type MenuListProps
} from "./ui"
import { Icon } from "@ren/shared/ui/Icon"
import logo from '/Logo.png'

const ListMenu: MenuListProps[] = [
  {title:"Main", MenuItemList: [
      {type: "nav", path: "/", label: "Overview" , Icon: <Icon name="Overview" />},
      {type: "nav", path: "/timeline", label: "Timeline", Icon: <Icon name="Timeline" />},
      {type: "nav", path: "/statistics", label: "Statistics", Icon: <Icon name="Statistic" />},
      {type: "nav", path: "/activities", label: "Activities", Icon: <Icon name="Activities" />},
    ]
  },
  {title: "Tools", MenuItemList: [
      {type: "btn", label: "Start mow", onClick: () => {}, Icon: <Icon name="Lightning" />},
      {type: "btn", label: "Create record", onClick: () => {}, Icon: <Icon name="PlusIcon" />}
    ]},
  {title:"More", MenuItemList: [
    {type: "nav", path: "/settings", label: "Settings", Icon: <Icon name="Settings" />},
  ]}
]

export function SidebarMenu() {
  return (
    <SidebarMenuLayer>
      <SidebarLogoImg  props={{ src: logo, alt: "Logo", height: 43, width: 189 }}/>
      <SidebarNavigationLayer>
        <MenuList {...ListMenu[0]} />
        <MenuList {...ListMenu[1]} />
        <MenuList {...ListMenu[2]} className="mt-auto
        *:first:border-b
        *:first:border-[var(--custom-gray-400)]
        *:first:pb-2"/>
      </SidebarNavigationLayer>
    </SidebarMenuLayer>
  )
}