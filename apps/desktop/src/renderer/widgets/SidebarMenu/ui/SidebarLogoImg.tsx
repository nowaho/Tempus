import type { ImgHTMLAttributes } from 'react';

export function SidebarLogoImg({ props }: { props: ImgHTMLAttributes<HTMLImageElement> }) {
  return <img {...props}  alt={props.alt}/>;
}
