import {
  SidebarMenuLayer,
  SidebarNavigationLayer,
  SidebarLogoImg,
  MenuList,
  type MenuListProps
} from "./ui"
import logo from '/Logo.png'
import { ROUTES } from '@ren/shared/model/routes'

const ListMenu: MenuListProps[] = [
  {title:"Main", MenuItemList: [
      {type: "nav", path: ROUTES.OVERVIEW, label: "Overview" , iconName: "Overview"},
      {type: "nav", path: ROUTES.SESSIONS, label: "Sessions", iconName: "Timeline"},
      {type: "nav", path: ROUTES.STATISTICS, label: "Statistics", iconName: "Statistic"},
      {type: "nav", path: ROUTES.ACTIVITIES, label: "Activities", iconName: "Activities"},
    ]
  },
  {title: "Tools", MenuItemList: [
      {type: "btn", label: "Start mow", onClick: () => {}, iconName: "Lightning"},
      {type: "btn", label: "Create record", onClick: () => {}, iconName: "PlusIcon"}
    ]},
  {title:"More", MenuItemList: [
    {type: "nav", path: ROUTES.SETTINGS, label: "Settings", iconName: "Settings"},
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
