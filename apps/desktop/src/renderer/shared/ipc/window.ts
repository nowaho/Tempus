export const windowMenu: Window["electron"]["menu"] = {
  minimize: () => window.electron.menu.minimize(),
  toggleMaximize: () => window.electron.menu.toggleMaximize(),
  close: () => window.electron.menu.close(),
  getState: () => window.electron.menu.getState(),
  onStateChange: (callback) => window.electron.menu.onStateChange(callback),
};
