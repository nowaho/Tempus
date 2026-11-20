import { useId } from "react";
import { Slider } from "@ren/shared/ui/shadcn/slider";

interface TimerTextSizeProps {
  size: number;
  setSize: (size: number) => void;
  className?: string;
}

export function TimerTextSize({ size, setSize, className }: TimerTextSizeProps) {
  const inputId = useId();
  return (
    <div className={className}>
      <label id={inputId} className="block text-center text-xs text-muted-foreground">
        Timer text size · {size} px
      </label>
      <Slider
        aria-labelledby={inputId}
        value={[size]}
        onValueChange={([value]) => setSize(value)}
        min={32}
        max={256}
        step={1}
        className="mt-3 w-48"
      />
    </div>
  );
}
