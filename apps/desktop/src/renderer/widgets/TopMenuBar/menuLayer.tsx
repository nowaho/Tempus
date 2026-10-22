import { useWindowState } from "@/renderer/shared/hooks/useWindowState.tsx";

interface TopMenuBarLayerProps {
  children: React.ReactNode;
}

export function TopMenuBarLayer({ children }: TopMenuBarLayerProps) {
  const { isFullScreen } = useWindowState();

  return (
    <>
      {!isFullScreen && (
        <menu className=" w-full flex items-center justify-end bg-black">
          {children}
        </menu>
      )}
    </>
  );
}
