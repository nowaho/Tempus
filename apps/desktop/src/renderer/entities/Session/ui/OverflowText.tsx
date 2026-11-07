import { Button } from "@ren/shared/ui/shadcn/button";
import type { ReactNode } from "react";
import { useTextOverflow } from "@ren/shared/hooks/useTextOverflow";
import { Tooltip } from "radix-ui";

export function OverflowText({
  text,
  children,
}: {
  text: string;
  children?: ReactNode;
}) {
  const { textRef, overflowing, measureOverflow } = useTextOverflow();

  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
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
      </Tooltip.Trigger>
      {overflowing && (
        <Tooltip.Portal>
          <Tooltip.Content
            sideOffset={6}
            collisionPadding={12}
            className="z-50 max-w-[min(24rem,calc(100vw-24px))] rounded-lg border border-border bg-popover px-3 py-2 text-sm text-popover-foreground shadow-lg break-words"
          >
            {text}
            <Tooltip.Arrow className="fill-popover" />
          </Tooltip.Content>
        </Tooltip.Portal>
      )}
    </Tooltip.Root>
  );
}
