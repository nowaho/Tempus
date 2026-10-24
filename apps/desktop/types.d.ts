export {};
import type { ApiElectron } from "./src/main/preload.cts";

declare global {
  type Icon = FC<SVGProps<SVGSVGElement>>;
  type Image = {src: string, alt: string, height: number, width: number}
  interface Window {
    electron: ApiElectron;
  }
}
