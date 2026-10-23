import { useWindowState } from "@ren/shared/hooks/useWindowState.tsx";

interface TopMenuBarLayerProps {
  children: React.ReactNode;
}

export function TopMenuBarLayer({ children }: TopMenuBarLayerProps) {
  const { isFullScreen } = useWindowState();

  return (
    <>
      {!isFullScreen && (
        <menu className=" w-full flex items-center justify-between  gap-2  bg-black app-drag">
          {children}
        </menu>
      )}
    </>
  );
}
