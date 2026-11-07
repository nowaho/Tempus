import {
  SidebarNavBtn,
  SidebarBtn,
  type SideBarMenuItem,
} from "./SidebarBtns.tsx";

export interface MenuListProps {
  MenuItemList: SideBarMenuItem[];
  title: string;
  className?: string;
  compact?: boolean;
  divider?: boolean;
}

export function MenuList({
  MenuItemList,
  className = "",
  title,
  compact = false,
  divider = false,
}: MenuListProps) {
  return (
    <ul aria-label={title} className={`flex flex-col gap-[10px] ${className}`}>
      <li
        aria-hidden={compact || undefined}
        className={`text-[16px] font-bold text-[var(--custom-gray-400)] uppercase ${compact ? "h-[24px]" : "px-[16px]"} ${divider ? "border-b border-[var(--custom-gray-400)] pb-2" : ""}`}
      >
        {!compact && title}
      </li>
      {MenuItemList.map((item, index) => (
        <li key={index}>
          {item.type === "btn" ? (
            <SidebarBtn {...item} compact={compact} />
          ) : (
            <SidebarNavBtn {...item} compact={compact} />
          )}
        </li>
      ))}
    </ul>
  );
}
