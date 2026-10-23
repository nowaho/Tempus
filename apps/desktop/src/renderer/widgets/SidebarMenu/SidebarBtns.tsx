import { NavLink } from "react-router-dom";
import type { Route } from "@ren/shared/model/routes.ts";

export interface SidebarBtnProps {
  type: "btn";
  Icon: Icon;
  text: string;
  onClick: () => void
}

export interface SidebarNavProps {
  type: "nav";
  Icon: Icon;
  path: Route;
  label: string;
}

export type SideBarMenuItem = SidebarBtnProps | SidebarNavProps

export function SideBarBtn({Icon, text, onClick}: SidebarBtnProps) {
  return (
    <button className="inline-flex items-center gap-2" onClick={onClick}>
      <Icon />
      <p className="text-[16px]">
        {text}
      </p>
    </button>
  )
}

export function SidebarNavBtn({path, label, Icon}: SidebarNavProps) {
  return (
    <NavLink
      to={path}
      className={({ isActive }) => ` 
      inline-flex items-center gap-2
      ${isActive && "text-red-500" } 
      `}
    >
      {Icon}
      {label}
    </NavLink>
  );
}