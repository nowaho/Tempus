export {};
import type { ApiElectron } from "./src/main/preload.cts";

declare global {
  interface Window {
    electron: ApiElectron;
  }
}
