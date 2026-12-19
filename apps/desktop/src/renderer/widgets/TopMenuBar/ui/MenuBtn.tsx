import { Button } from "@/shared/ui";
export interface MenuBtnProps {
  onClick: () => void;
  children: React.ReactNode;
  role: "minimize" | "toggleMaximize" | "close";
  label: string;
}

export function MenuBtn({ onClick, children, role, label }: MenuBtnProps) {
  return (
    <Button
      variant="unstyled"
      size="none"
      onClick={onClick}
      aria-label={label}
      className={`px-3 py-2 app-nodrag
       ${role === "minimize" && "hover:bg-[var(--titlebar-hover)] text-white"} 
       ${role === "toggleMaximize" && "hover:bg-[var(--titlebar-hover)] text-white"} 
       ${role === "close" && "hover:bg-[var(--titlebar-close-hover)] text-white"}
       `}
    >
      {children}
    </Button>
  );
}
