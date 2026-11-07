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

export function SidebarBtn({ iconName, label, onClick, compact = false }: SidebarBtnProps & { compact?: boolean }) {
  return (
    <Button
      variant="ghost"
      size="none"
      className={`w-full gap-5 rounded-lg py-2 font-bold ${compact ? "justify-center px-0" : "justify-start px-4"}`}
      aria-label={label}
      title={compact ? label : undefined}
      onClick={onClick}
    >
      <Icon name={iconName} />
      {!compact && <p className="text-[16px]">{label}</p>}
    </Button>
  );
}

export function SidebarNavBtn({ path, label, iconName, compact = false }: SidebarNavProps & { compact?: boolean }) {
  return (
    <NavLink
      to={path}
      aria-label={label}
      title={compact ? label : undefined}
      className={({ isActive }) => ` 
      inline-flex items-center w-full rounded-lg py-2 font-bold text-[16px]
      ${compact ? "justify-center px-0" : "px-4 gap-5"}
      ${isActive && "bg-[var(--custom-gray-800)]"} 
      `}
    >
      <Icon name={iconName} />
      {!compact && label}
    </NavLink>
  );
}
