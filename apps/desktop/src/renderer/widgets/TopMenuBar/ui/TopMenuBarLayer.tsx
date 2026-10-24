interface TopMenuBarLayerProps {
  children: React.ReactNode;
  isFullScreen: boolean
}

export function TopMenuBarLayer({ children, isFullScreen }: TopMenuBarLayerProps) {
  return (
    <>
      {!isFullScreen && (
        <nav className=" w-full flex items-center justify-between gap-2 bg-black app-drag top-0"
             aria-label="top menu bar">
          {children}
        </nav>
      )}
    </>
  );
}
