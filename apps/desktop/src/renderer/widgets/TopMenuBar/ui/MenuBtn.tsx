import { Button } from "@ren/shared/ui/shadcn/button";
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
       ${role === "minimize" && "hover:bg-gray-900 text-white"} 
       ${role === "toggleMaximize" && "hover:bg-gray-900 text-white"} 
       ${role === "close" && "hover:bg-red-700 text-white"}
       `}
    >
      {children}
    </Button>
  );
}
