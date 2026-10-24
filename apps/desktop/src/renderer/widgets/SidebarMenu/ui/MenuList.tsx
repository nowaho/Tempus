import {
  SidebarNavBtn,
  SidebarBtn,
  type SideBarMenuItem,
} from "./SidebarBtns.tsx";

export interface MenuListProps {
  MenuItemList: SideBarMenuItem[];
  title: string;
  className?: string;
}

export function MenuList({ MenuItemList, className, title }: MenuListProps) {
  return (
    <ul className={`flex flex-col gap-[10px] ${className}`}>
      <li className=" px-[16px] text-[16px] font-bold text-[var(--custom-gray-400)] uppercase">{title}</li>
      {MenuItemList.map((item, index) => (
        <li key={index}>
          {item.type === "btn" ? (
            <SidebarBtn {...item} />
          ) : (
            <SidebarNavBtn {...item} />
          )}
        </li>
      ))}
    </ul>
  );
}