import { Button } from "@ren/shared/ui/shadcn/button";
import { useRef, useState, type ReactNode } from "react";
import { Tooltip } from "radix-ui";

export function OverflowText({
  text,
  children,
}: {
  text: string;
  children?: ReactNode;
}) {
  const label = useRef<HTMLSpanElement>(null);
  const [overflowing, setOverflowing] = useState(false);
  const measure = () => {
    const element = label.current;
    setOverflowing(!!element && element.scrollWidth > element.clientWidth);
  };

  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
        <Button
          variant="unstyled"
          size="none"
          type="button"
          aria-label={text}
          onMouseEnter={measure}
          onFocus={measure}
          className="block w-full min-w-0 rounded text-left focus-visible:outline-2 focus-visible:outline-ring"
        >
          <span ref={label} className="block truncate">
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
