import { useEffect, useState } from "react";

type WindowState = Awaited<ReturnType<typeof window.electron.menu.getState>>;

export function useWindowState() {
  const [state, setState] = useState<WindowState>({
    isMinimized: false,
    isMaximized: false,
    isFullScreen: false,
  });

  useEffect(() => {
    window.electron.menu.getState().then(setState);
    return window.electron.menu.onStateChange(setState);
  }, []);

  return state;
}
