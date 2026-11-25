import type { ElectronApi } from "./api";

declare global {
  interface Window {
    electron: ElectronApi;
  }
}
