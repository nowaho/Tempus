
import {SidebarNavBtn, SideBarBtn, type SideBarMenuItem} from "./SidebarBtns.tsx";

export interface MenuListProps {
  MenuItemList: SideBarMenuItem[];
  title: string;
  className?: string;
}

export function MenuList({ MenuItemList, className, title }: MenuListProps) {
  return (
    <ul className={className}>
      <li>{title}</li>
      {MenuItemList.map((item) => (
        <li>
          {item.type === "btn" ?
            <SideBarBtn {...item} /> :
            <SidebarNavBtn {...item} />}
        </li>
      ))}
    </ul>
  );
}