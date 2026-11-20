import * as React from "react";
import { Slider as SliderPrimitive } from "radix-ui";
import { cn } from "@ren/shared/lib/utils";

export function Slider({ className, ...props }: React.ComponentProps<typeof SliderPrimitive.Root>) {
  return (
    <SliderPrimitive.Root className={cn("relative flex w-full touch-none items-center select-none", className)} {...props}>
      <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-secondary">
        <SliderPrimitive.Range className="absolute h-full bg-primary" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb className="block size-4 rounded-full border border-primary bg-background shadow-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/50" />
    </SliderPrimitive.Root>
  );
}
