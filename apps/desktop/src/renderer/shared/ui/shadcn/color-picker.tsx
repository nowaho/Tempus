import * as React from "react";
import * as ArkColorPicker from "@ark-ui/react/color-picker";
import { Popover as PopoverPrimitive } from "radix-ui";
import { cn } from "@/shared/lib/utils";

type Color = NonNullable<ArkColorPicker.ColorPickerRootProps["value"]>;
type ColorValue = string | Color;

export interface ColorPickerProps
  extends Omit<
    ArkColorPicker.ColorPickerRootProps,
    | "value"
    | "defaultValue"
    | "onValueChange"
    | "open"
    | "defaultOpen"
    | "onOpenChange"
  > {
  value?: ColorValue;
  defaultValue?: ColorValue;
  onValueChange?: (details: ArkColorPicker.ColorPickerValueChangeDetails) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (
    details: ArkColorPicker.ColorPickerOpenChangeDetails,
  ) => void;
}

function resolveColor(color: ColorValue | undefined): Color | undefined {
  if (color == null) return undefined;
  if (typeof color !== "string") return color;

  const trimmed = color.trim();
  if (!trimmed) return undefined;

  try {
    return ArkColorPicker.parseColor(trimmed);
  } catch {
    return undefined;
  }
}

const ColorPicker = React.forwardRef<HTMLDivElement, ColorPickerProps>(
  (
    {
      className,
      value,
      defaultValue,
      onValueChange,
      open: openProp,
      defaultOpen = false,
      onOpenChange,
      children,
      ...props
    },
    ref,
  ) => {
    const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
    const open = openProp ?? internalOpen;
    const isOpenControlled = openProp !== undefined;

    const parsedValue = React.useMemo(() => resolveColor(value), [value]);
    const parsedDefaultValue = React.useMemo(
      () => resolveColor(defaultValue),
      [defaultValue],
    );

    const handleArkOpenChange = React.useCallback(
      (details: ArkColorPicker.ColorPickerOpenChangeDetails) => {
        if (!isOpenControlled) setInternalOpen(details.open);
        onOpenChange?.(details);
      },
      [isOpenControlled, onOpenChange],
    );

    const handlePopoverOpenChange = React.useCallback(
      (nextOpen: boolean) => {
        if (!isOpenControlled) setInternalOpen(nextOpen);
      },
      [isOpenControlled],
    );

    return (
      <ArkColorPicker.ColorPickerRoot
        ref={ref}
        data-slot="color-picker"
        className={cn("relative flex w-full max-w-64 flex-col gap-2", className)}
        value={parsedValue}
        defaultValue={parsedDefaultValue}
        open={open}
        onOpenChange={handleArkOpenChange}
        onValueChange={onValueChange}
        {...props}
      >
        <PopoverPrimitive.Root
          open={open}
          onOpenChange={handlePopoverOpenChange}
        >
          {children}
        </PopoverPrimitive.Root>
      </ArkColorPicker.ColorPickerRoot>
    );
  },
);
ColorPicker.displayName = "ColorPicker";

const ColorPickerControl = React.forwardRef<
  HTMLDivElement,
  ArkColorPicker.ColorPickerControlProps
>(({ className, ...props }, ref) => (
  <ArkColorPicker.ColorPickerControl
    ref={ref}
    data-slot="color-picker-control"
    className={cn("relative w-full", className)}
    {...props}
  />
));
ColorPickerControl.displayName = "ColorPickerControl";

const ColorPickerTrigger = React.forwardRef<
  HTMLButtonElement,
  ArkColorPicker.ColorPickerTriggerProps
>(({ className, ...props }, ref) => (
  <PopoverPrimitive.Trigger asChild>
    <ArkColorPicker.ColorPickerTrigger
      ref={ref}
      data-slot="color-picker-trigger"
      className={cn(
        "inline-flex size-7 shrink-0 items-center justify-center rounded-lg outline-none transition focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=open]:bg-secondary/60",
        className,
      )}
      {...props}
    />
  </PopoverPrimitive.Trigger>
));
ColorPickerTrigger.displayName = "ColorPickerTrigger";

const ColorPickerSwatchPreview = React.forwardRef<
  HTMLDivElement,
  ArkColorPicker.ColorPickerValueSwatchProps
>(({ className, ...props }, ref) => (
  <ArkColorPicker.ColorPickerValueSwatch
    ref={ref}
    data-slot="color-picker-swatch-preview"
    className={cn(
      "size-5 shrink-0 rounded-md border border-black/15 shadow-xs",
      className,
    )}
    {...props}
  />
));
ColorPickerSwatchPreview.displayName = "ColorPickerSwatchPreview";

const inputClass =
  "flex h-full w-full min-w-0 flex-1 rounded-none border-0 bg-transparent px-2.5 py-2 text-sm text-foreground shadow-none outline-none placeholder:text-muted-foreground focus-visible:ring-0 aria-invalid:ring-0";

const ColorPickerInput = React.forwardRef<
  HTMLInputElement,
  Omit<ArkColorPicker.ColorPickerChannelInputProps, "channel">
>(({ className, ...props }, ref) => (
  <ArkColorPicker.ColorPickerChannelInput
    ref={ref}
    channel="hex"
    data-slot="color-picker-input"
    className={props.asChild ? className : cn(inputClass, className)}
    {...props}
  />
));
ColorPickerInput.displayName = "ColorPickerInput";

const ColorPickerContent = React.forwardRef<
  HTMLDivElement,
  ArkColorPicker.ColorPickerContentProps
>(({ className, children, ...props }, ref) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      data-slot="color-picker-content"
      align="start"
      side="bottom"
      sideOffset={6}
      collisionPadding={8}
      className="z-50 origin-(--radix-popover-content-transform-origin) outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2"
    >
      <ArkColorPicker.ColorPickerContent
        ref={ref}
        data-slot="color-picker-panel"
        role="presentation"
        className={cn(
          "flex w-64 flex-col gap-3 rounded-2xl border border-border bg-popover p-3 text-popover-foreground shadow-xl outline-none",
          className,
        )}
        {...props}
      >
        {children}
      </ArkColorPicker.ColorPickerContent>
    </PopoverPrimitive.Content>
  </PopoverPrimitive.Portal>
));
ColorPickerContent.displayName = "ColorPickerContent";

const ColorPickerArea = React.forwardRef<
  HTMLDivElement,
  ArkColorPicker.ColorPickerAreaProps
>(({ className, children, ...props }, ref) => (
  <ArkColorPicker.ColorPickerArea
    ref={ref}
    data-slot="color-picker-area"
    className={cn(
      "relative h-36 w-full overflow-hidden rounded-xl",
      className,
    )}
    {...props}
  >
    <ArkColorPicker.ColorPickerAreaBackground
      data-slot="color-picker-area-background"
      className="absolute! inset-0 rounded-[inherit]"
    />
    {children}
  </ArkColorPicker.ColorPickerArea>
));
ColorPickerArea.displayName = "ColorPickerArea";

const ColorPickerAreaThumb = React.forwardRef<
  HTMLDivElement,
  ArkColorPicker.ColorPickerAreaThumbProps
>(({ className, ...props }, ref) => (
  <ArkColorPicker.ColorPickerAreaThumb
    ref={ref}
    data-slot="color-picker-area-thumb"
    className={cn(
      "size-4 rounded-full border-2 border-white shadow-md outline-none focus-visible:ring-2 focus-visible:ring-ring",
      className,
    )}
    {...props}
  />
));
ColorPickerAreaThumb.displayName = "ColorPickerAreaThumb";

const ColorPickerView = React.forwardRef<
  HTMLDivElement,
  ArkColorPicker.ColorPickerViewProps
>(({ className, ...props }, ref) => (
  <ArkColorPicker.ColorPickerView
    ref={ref}
    data-slot="color-picker-view"
    className={cn("flex flex-col gap-3", className)}
    {...props}
  />
));
ColorPickerView.displayName = "ColorPickerView";

const ColorPickerSlider = React.forwardRef<
  HTMLDivElement,
  ArkColorPicker.ColorPickerChannelSliderProps
>(({ className, children, ...props }, ref) => (
  <ArkColorPicker.ColorPickerChannelSlider
    ref={ref}
    data-slot="color-picker-slider"
    className={cn(
      "relative flex w-full touch-none items-center py-1",
      className,
    )}
    {...props}
  >
    <ArkColorPicker.ColorPickerChannelSliderTrack
      data-slot="color-picker-slider-track"
      className="relative h-3 w-full rounded-full shadow-inner"
    >
      {children}
      <ArkColorPicker.ColorPickerChannelSliderThumb
        data-slot="color-picker-slider-thumb"
        className="absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
    </ArkColorPicker.ColorPickerChannelSliderTrack>
  </ArkColorPicker.ColorPickerChannelSlider>
));
ColorPickerSlider.displayName = "ColorPickerSlider";

const ColorPickerTransparencyGrid = React.forwardRef<
  HTMLDivElement,
  ArkColorPicker.ColorPickerTransparencyGridProps
>(({ className, ...props }, ref) => (
  <ArkColorPicker.ColorPickerTransparencyGrid
    ref={ref}
    data-slot="color-picker-transparency-grid"
    className={cn("rounded-full", className)}
    {...props}
  />
));
ColorPickerTransparencyGrid.displayName = "ColorPickerTransparencyGrid";

export {
  ColorPicker,
  ColorPickerArea,
  ColorPickerAreaThumb,
  ColorPickerContent,
  ColorPickerControl,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSwatchPreview,
  ColorPickerTransparencyGrid,
  ColorPickerTrigger,
  ColorPickerView,
};
