interface TopMenuBarLayerProps {
  children: React.ReactNode;
}

export function TopMenuBarLayer({ children }: TopMenuBarLayerProps) {
  return (
    <nav
      className="w-full flex items-center justify-between gap-2 bg-[var(--titlebar)] app-drag top-0"
      aria-label="top menu bar"
    >
      {children}
    </nav>
  );
}
