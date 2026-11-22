import type { Image } from "shared/types";

interface MenuTitleProps {
  image: Image;
  title: string;
}

export function MenuTitle({ image, title }: MenuTitleProps) {
  return (
    <span className="flex items-center gap-2 p-2  text-white">
      <img {...image} />
      {title}
    </span>
  );
}
