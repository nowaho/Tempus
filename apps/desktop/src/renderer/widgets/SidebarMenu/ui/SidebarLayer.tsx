
export function SidebarMenuLayer({children}: {children: React.ReactNode}) {
  return (
    <aside
      className="w-[250px] h-full
    px-[20px] py-[25px] gap-[35px] rounded-[30px]
    bg-[#131313]
    flex flex-col "
    >
      {children}
    </aside>
  );
}

export function SidebarNavigationLayer({children}: {children: React.ReactNode}) {
  return (
    <nav aria-label="sidebar menu" className="flex flex-col gap-[45px] h-full">
      {children}
    </nav>
  );
}
