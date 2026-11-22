import type { ElectronApi } from "./window";

declare global {
  interface Window {
    electron: ElectronApi;
  }
}
