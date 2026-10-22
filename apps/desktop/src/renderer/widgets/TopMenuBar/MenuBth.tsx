interface MenuButProps {
  onClick: () => void;
  children: React.ReactNode;
  role: "minimize" | "toggleMaximize" | "close";
}
export function MenuBth({ onClick, children, role }: MenuButProps) {
  return (
    <button
      onClick={onClick}
      className={`p-3 flex 
       ${role === "minimize" && "hover:bg-gray-900 text-white"} 
       ${role === "toggleMaximize" && "hover:bg-gray-900 text-white"} 
       ${role === "close" && "hover:bg-red-700 text-white"}
       `}
    >
      {children}
    </button>
  );
}
