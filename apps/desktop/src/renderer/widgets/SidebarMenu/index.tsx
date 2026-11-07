import {
  SidebarMenuLayer,
  SidebarNavigationLayer,
  SidebarLogoImg,
  MenuList,
  type MenuListProps
} from "./ui"
import logo from '/Logo.png'
import { useState } from 'react'
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { Button } from '@ren/shared/ui/shadcn/button'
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
  const [compact, setCompact] = useState(() => {
    try {
      return localStorage.getItem('tempus.sidebar.compact') === 'true'
    } catch {
      return false
    }
  })
  const toggleSize = () => {
    const next = !compact
    setCompact(next)
    try {
      localStorage.setItem('tempus.sidebar.compact', String(next))
    } catch {
      // Keep the control usable when storage is unavailable.
    }
  }
  const sizeLabel = compact ? 'Expand sidebar' : 'Collapse sidebar'
  return (
    <SidebarMenuLayer compact={compact}>
      <div className={`h-[43px] shrink-0 overflow-hidden ${compact ? 'w-[50px] self-center' : 'w-[189px]'}`}>
        <SidebarLogoImg props={{ src: logo, alt: "Tempus", height: 43, width: 189, className: 'h-[43px] w-[189px] max-w-none' }}/>
      </div>
      <SidebarNavigationLayer>
        <MenuList {...ListMenu[0]} compact={compact} />
        <MenuList {...ListMenu[1]} compact={compact} />
        <div className="mt-auto flex shrink-0 flex-col gap-[10px]">
        <MenuList {...ListMenu[2]} compact={compact} className="
        *:first:border-b
        *:first:border-[var(--custom-gray-400)]
        *:first:pb-2"/>
      <Button
        variant="ghost"
        size="none"
        onClick={toggleSize}
        aria-label={sizeLabel}
        aria-expanded={!compact}
        title={sizeLabel}
        className={`w-full shrink-0 rounded-lg py-2 gap-5 ${compact ? 'justify-center px-0' : 'justify-start px-4'}`}
      >
        {compact ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
        {!compact && <span>Collapse sidebar</span>}
      </Button>
        </div>
      </SidebarNavigationLayer>
    </SidebarMenuLayer>
  )
}
