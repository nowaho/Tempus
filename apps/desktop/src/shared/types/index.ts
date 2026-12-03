import type { FC, SVGProps } from "react";

export type Icon = FC<SVGProps<SVGSVGElement>>;

export type Image = {
  src: string;
  alt: string;
  height?: number;
  width?: number;
};

export * from "./db";
export * from './entity'
export * from './icon.ts'
