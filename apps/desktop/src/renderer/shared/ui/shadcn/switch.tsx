import * as React from "react";
import { Switch as SwitchPrimitive } from "radix-ui";
import { cn } from "@/shared/lib/utils";

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitive.Root
    ref={ref}
    data-slot="switch"
    className={cn(
      "inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 shadow-inner motion-safe:transition-colors",
      "ring-1 ring-inset ring-[var(--switch-border)] data-[state=checked]:bg-[var(--switch-on)] data-[state=unchecked]:bg-[var(--switch-off)]",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      "disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    {...props}
  >
    <SwitchPrimitive.Thumb
      data-slot="switch-thumb"
      className="pointer-events-none block size-5 rounded-full shadow-sm motion-safe:transition-transform data-[state=checked]:translate-x-5 data-[state=checked]:bg-[var(--switch-thumb-on)] data-[state=unchecked]:translate-x-0 data-[state=unchecked]:bg-[var(--switch-thumb-off)]"
    />
  </SwitchPrimitive.Root>
));

Switch.displayName = SwitchPrimitive.Root.displayName;

export { Switch };
