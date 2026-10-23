export {};
import type { ApiElectron } from "./src/main/preload.cts";

declare global {
  type Icon = FC<SVGProps<SVGSVGElement>>;
  interface Window {
    electron: ApiElectron;
  }
}
