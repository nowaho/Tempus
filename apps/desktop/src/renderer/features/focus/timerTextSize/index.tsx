import { useId } from "react";
import { SESSION_TIMER_TEXT_SIZE_LIMITS, usePreference } from "@/shared/model/preferences";
import { Slider } from "@/shared/ui/shadcn/slider";

export function TimerTextSize({className}: {className?: string}) {
  const [size, setSize] = usePreference("sessions", "timerTextSize");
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
        min={SESSION_TIMER_TEXT_SIZE_LIMITS.min}
        max={SESSION_TIMER_TEXT_SIZE_LIMITS.max}
        step={1}
        className="mt-3 w-48"
      />
    </div>
  );
}
