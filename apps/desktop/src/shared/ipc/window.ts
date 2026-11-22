export const WINDOW_CHANNELS = {
  minimize: "window:minimize",
  toggleMaximize: "window:toggleMaximize",
  close: "window:close",
  getState: "window:getState",
  state: "window:state",
} as const;

export interface WindowState {
  isMinimized: boolean;
  isMaximized: boolean;
  isFullScreen: boolean;
}

export interface ElectronApi {
  menu: {
    minimize: () => void;
    toggleMaximize: () => void;
    close: () => void;
    getState: () => Promise<WindowState>;
    onStateChange: (callback: (state: WindowState) => void) => () => void;
  };
}
