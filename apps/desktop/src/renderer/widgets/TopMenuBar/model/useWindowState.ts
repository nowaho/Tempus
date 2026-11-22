import { useEffect, useState } from "react";

import type { WindowState } from "shared/ipc/window";
import { windowMenu } from "@/shared/ipc/window";

export function useWindowState() {
  const [state, setState] = useState<WindowState>({
    isMinimized: false,
    isMaximized: false,
    isFullScreen: false,
  });

  useEffect(() => {
    windowMenu.getState().then(setState);
    return windowMenu.onStateChange(setState);
  }, []);

  return state;
}
