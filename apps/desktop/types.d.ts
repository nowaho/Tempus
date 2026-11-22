export {};
import type { FC, SVGProps } from "react";
import type { ElectronApi } from "./src/shared/ipc/window";

declare global {
  type Icon = FC<SVGProps<SVGSVGElement>>;
  type Image = {src: string, alt: string, height: number, width: number}
  interface Window {
    electron: ElectronApi;
  }
}
