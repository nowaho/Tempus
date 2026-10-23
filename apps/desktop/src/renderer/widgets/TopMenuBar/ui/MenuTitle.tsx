interface MenuTitleProps {
  imgUrl: string;
  altText: string;
  title: string;
}

export function MenuTitle({ imgUrl, altText, title }: MenuTitleProps) {
  return (
    <span className="flex items-center gap-2 p-2  text-white">
      <img src={imgUrl} alt={altText} height={20} width={20} />
      {title}
    </span>
  );
}
