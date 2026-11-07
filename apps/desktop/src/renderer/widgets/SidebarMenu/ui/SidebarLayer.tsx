export function SidebarMenuLayer({
  children,
  compact = false,
}: {
  children: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <aside
      className={`${compact ? "w-[88px] min-w-[88px] px-[12px]" : "w-[250px] min-w-[250px] px-[20px]"} h-full shrink-0 motion-safe:transition-[width,min-width,padding] motion-safe:duration-200
    pt-[25px] pb-[20px] gap-[35px] rounded-[30px]
    bg-[var(--custom-gray-700)]/30
    glass-effect
    flex flex-col
    overflow-x-hidden
    sticky
    top-0
    `}
    >
      {children}
    </aside>
  );
}

export function SidebarNavigationLayer({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <nav
      aria-label="sidebar menu"
      className="flex min-h-0 flex-1 flex-col gap-[45px]"
    >
      {children}
    </nav>
  );
}

export function SidebarFooter({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-auto flex shrink-0 flex-col gap-[10px]">{children}</div>
  );
}
