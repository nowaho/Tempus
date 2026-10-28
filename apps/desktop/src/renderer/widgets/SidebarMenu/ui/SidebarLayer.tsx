
export function SidebarMenuLayer({children}: {children: React.ReactNode}) {
  return (
    <aside
      className=" w-[250px] min-w-[250px] h-full
    px-[20px] pt-[25px] pb-[20px] gap-[35px] rounded-[30px]
    bg-[var(--custom-gray-700)]/30
    glass-effect
    flex flex-col
    overflow-y-auto
    sticky
    top-0
    "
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
