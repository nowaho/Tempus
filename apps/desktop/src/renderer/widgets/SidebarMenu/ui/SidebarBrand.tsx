import logo from "/Logo.png";
import desktopIcon from "/compact.svg";

export function SidebarBrand({ compact }: { compact: boolean }) {
  return (
    <img
      src={compact ? desktopIcon : logo}
      alt="Tempus"
      className={`shrink-0 max-w-none ${compact ? "h-[48px] w-[48px] self-center object-contain" : "h-[43px] w-[189px]"}`}
    />
  );
}
