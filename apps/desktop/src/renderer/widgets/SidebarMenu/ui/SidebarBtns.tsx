import { NavLink } from "react-router-dom";
import type { Route } from "@ren/shared/model/routes.ts";

export interface SidebarBtnProps {
  type: "btn";
  label: string;
  Icon: Icon;
  onClick: () => void
}

export interface SidebarNavProps {
  type: "nav";
  label: string;
  Icon: Icon;
  path: Route;
}

export type SideBarMenuItem = SidebarBtnProps | SidebarNavProps

export function SidebarBtn({Icon, label, onClick}: SidebarBtnProps) {
  return (
    <button className="inline-flex items-center SidebarBtn" onClick={onClick}>
      {Icon}
      <p className="text-[16px]">
        {label}
      </p>
    </button>
  )
}

export function SidebarNavBtn({path, label, Icon}: SidebarNavProps) {
  return (
    <NavLink
      to={path}
      className={({ isActive }) => ` 
      inline-flex items-center SidebarBtn
      ${isActive && "bg-[var(--custom-gray-800)]" } 
      `}
    >
      {Icon}
      {label}
    </NavLink>
  );
}