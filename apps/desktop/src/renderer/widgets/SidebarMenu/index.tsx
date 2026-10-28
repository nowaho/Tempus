import {
  SidebarMenuLayer,
  SidebarNavigationLayer,
  SidebarLogoImg,
  MenuList,
  type MenuListProps
} from "./ui"
import {
  OverviewIcon,
  TimelineIcon,
  StatisticsIcon,
  ActivitiesIcon,
  SettingsIcon,
  LightningIcon, PlusIcon
} from "@ren/assets";
import logo from  '@ren/assets/Logo.png'

const ListMenu: MenuListProps[] = [
  {title:"Main", MenuItemList: [
      {type: "nav", path: "/", label: "Overview" , Icon: <OverviewIcon />},
      {type: "nav", path: "/timeline", label: "Timeline", Icon: <TimelineIcon />},
      {type: "nav", path: "/statistics", label: "Statistics", Icon: <StatisticsIcon />},
      {type: "nav", path: "/activities", label: "Activities", Icon: <ActivitiesIcon />},
    ]
  },
  {title: "Tools", MenuItemList: [
      {type: "btn", label: "Start mow", onClick: () => {}, Icon: <LightningIcon />},
      {type: "btn", label: "Create record", onClick: () => {}, Icon: <PlusIcon />}
    ]},
  {title:"More", MenuItemList: [
    {type: "nav", path: "/settings", label: "Settings", Icon: <SettingsIcon />},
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