import { useEffect, useState } from "react";

import type { WindowState } from "shared/ipc/window";
import { windowMenu } from "./window";

export function useWindowState() {
  const [state, setState] = useState<WindowState>({
    isMinimized: false,
    isMaximized: false,
    isFullScreen: false,
  });

  useEffect(() => {
    let waitingForInitialState = true;
    const unsubscribe = windowMenu.onStateChange((nextState) => {
      waitingForInitialState = false;
      setState(nextState);
    });

    void windowMenu.getState().then(
      (initialState) => {
        if (waitingForInitialState) setState(initialState);
      },
      (error: unknown) => {
        if (waitingForInitialState) console.error("Unable to read window state", error);
      },
    );

    return () => {
      waitingForInitialState = false;
      unsubscribe();
    };
  }, []);

  return state;
}
