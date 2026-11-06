import { Button } from "@ren/shared/ui/shadcn/button";
import { NavLink } from "react-router-dom";
import type { Route } from "@ren/shared/model/routes.ts";
import type { IconName } from "@ren/shared/model/icons";
import { Icon } from "@ren/shared/ui/self/Icon";

export interface SidebarBtnProps {
  type: "btn";
  label: string;
  iconName: IconName;
  onClick: () => void;
}

export interface SidebarNavProps {
  type: "nav";
  label: string;
  iconName: IconName;
  path: Route;
}

export type SideBarMenuItem = SidebarBtnProps | SidebarNavProps;

export function SidebarBtn({ iconName, label, onClick }: SidebarBtnProps) {
  return (
    <Button
      variant="ghost"
      size="none"
      className="w-full justify-start gap-5 rounded-lg px-4 py-2 font-bold"
      onClick={onClick}
    >
      <Icon name={iconName} />
      <p className="text-[16px]">{label}</p>
    </Button>
  );
}

export function SidebarNavBtn({ path, label, iconName }: SidebarNavProps) {
  return (
    <NavLink
      to={path}
      className={({ isActive }) => ` 
      inline-flex items-center SidebarBtn
      ${isActive && "bg-[var(--custom-gray-800)]"} 
      `}
    >
      <Icon name={iconName} />
      {label}
    </NavLink>
  );
}
