import {
  Button,
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from "@/shared/ui";
import type { ReactNode } from "react";
import { useTextOverflow } from "@/shared/lib/hooks/useTextOverflow";

export function OverflowText({
  text,
  children,
}: {
  text: string;
  children?: ReactNode;
}) {
  const { textRef, overflowing, measureOverflow } = useTextOverflow();

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="unstyled"
          size="none"
          type="button"
          aria-label={text}
          onMouseEnter={measureOverflow}
          onFocus={measureOverflow}
          className="block w-full min-w-0 rounded text-left focus-visible:outline-2 focus-visible:outline-ring"
        >
          <span ref={textRef} className="block truncate">
            {children ?? text}
          </span>
        </Button>
      </TooltipTrigger>
      {overflowing && (
        <TooltipContent
          sideOffset={6}
          collisionPadding={12}
          className="max-w-[min(24rem,calc(100vw-24px))] rounded-lg border border-border bg-popover px-3 py-2 text-sm text-popover-foreground shadow-lg break-words animate-none! data-[state=open]:animate-none! data-[state=closed]:animate-none!"
        >
          {text}
          <TooltipArrow className="fill-popover" />
        </TooltipContent>
      )}
    </Tooltip>
  );
}
