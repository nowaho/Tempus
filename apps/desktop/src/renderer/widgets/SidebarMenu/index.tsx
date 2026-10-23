import { type MenuListProps, MenuList } from "@ren/widgets/SidebarMenu/MenuList";
import {
  OverviewIcon,
  TimelineIcon,
  StatisticsIcon,
  ActivitiesIcon,
  SettingsIcon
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
  {title:"More", MenuItemList: [
    {type: "nav", path: "/settings", label: "Settings", Icon: <SettingsIcon />},
  ]}
]

export function SidebarMenu() {
  return (
    <aside>
      <img src={logo} alt="Logo" height={50} width={212}/>
        <nav aria-label="sidebar menu">
          <MenuList {...ListMenu[0]} />
          <MenuList {...ListMenu[1]}/>
        </nav>
    </aside>
  )
}