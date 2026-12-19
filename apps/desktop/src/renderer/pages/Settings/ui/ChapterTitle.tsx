import { cn } from "@/shared/lib/utils";

export interface ChapterTitleProps {
  /** Anchor target used by the future settings chapter menu and scroll. */
  id: string;
  /** Chapter title text. */
  title: string;
  className?: string;
}

/** Heading for a settings chapter. */
export function ChapterTitle({ id, title, className }: ChapterTitleProps) {
  return (
    <h1 id={id} className={cn("group scroll-mt-4 text-4xl font-bold", className)}>
      {title}
      <span
        aria-hidden="true"
        className="ml-1 inline-block text-purple-500 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      >
        #
      </span>
    </h1>
  );
}
