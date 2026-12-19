import * as React from "react";
import { cn } from "@/shared/lib/utils";

type InputGroupAddonAlign =
  | "inline-start"
  | "inline-end"
  | "block-start"
  | "block-end";

export interface InputGroupAddonProps extends React.ComponentProps<"div"> {
  align?: InputGroupAddonAlign;
}

const InputGroup = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="input-group"
    role="group"
    className={cn(
      "group/input-group relative flex h-11 w-full min-w-0 items-center rounded-xl border border-input bg-[var(--field-background)] text-foreground shadow-xs transition-[color,box-shadow] outline-none focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/40 has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-destructive/20",
      className,
    )}
    {...props}
  />
));
InputGroup.displayName = "InputGroup";

const InputGroupAddon = React.forwardRef<HTMLDivElement, InputGroupAddonProps>(
  ({ className, align = "inline-start", ...props }, ref) => (
    <div
      ref={ref}
      data-slot="input-group-addon"
      data-align={align}
      role="group"
      className={cn(
        "flex cursor-text items-center justify-center gap-1 text-muted-foreground select-none",
        align === "inline-start" && "order-first pl-2",
        align === "inline-end" && "order-last pr-2",
        align === "block-start" && "order-first w-full justify-start px-2.5 pt-2",
        align === "block-end" && "order-last w-full justify-start px-2.5 pb-2",
        className,
      )}
      {...props}
    />
  ),
);
InputGroupAddon.displayName = "InputGroupAddon";

const InputGroupInput = React.forwardRef<
  HTMLInputElement,
  React.ComponentProps<"input">
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    data-slot="input-group-control"
    className={cn(
      "flex h-full w-full min-w-0 flex-1 rounded-none border-0 bg-transparent px-2.5 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive",
      className,
    )}
    {...props}
  />
));
InputGroupInput.displayName = "InputGroupInput";

export { InputGroup, InputGroupAddon, InputGroupInput };
