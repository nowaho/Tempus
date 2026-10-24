import { MenuBtn, type MenuBtnProps } from "./MenuBtn.tsx";

export function ListControls({ controls }: { controls: MenuBtnProps[] }) {
  return (
    <ul className="inline-flex gap-2">
      {controls.map((item, index) => (
        <li key={index}>
          <MenuBtn role={item.role} onClick={item.onClick} label={item.label}>
            {item.children}
          </MenuBtn>
        </li>
      ))}
    </ul>
  );
}
