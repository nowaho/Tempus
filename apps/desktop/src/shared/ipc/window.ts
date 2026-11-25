export const WINDOW_CHANNELS = {
  minimize: "window:minimize",
  toggleMaximize: "window:toggleMaximize",
  toggleFullscreen: "window:toggleFullscreen",
  close: "window:close",
  getState: "window:getState",
  state: "window:state",
} as const;

export interface WindowState {
  isMinimized: boolean;
  isMaximized: boolean;
  isFullScreen: boolean;
}

export interface WindowMenuApi {
  minimize: () => void;
  toggleMaximize: () => void;
  toggleFullscreen: () => Promise<void>;
  close: () => void;
  getState: () => Promise<WindowState>;
  onStateChange: (callback: (state: WindowState) => void) => () => void;
}
