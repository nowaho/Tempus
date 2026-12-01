import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/shared/lib/utils";

export interface TwoSidePickerProps {
  /** Content displayed between the left and right buttons. */
  value: ReactNode;
  /** Handler for the left (`<`) button. */
  onPrev: () => void;
  /** Handler for the right (`>`) button. */
  onNext: () => void;
  /** Disables the left button. */
  prevDisabled?: boolean;
  /** Disables the right button. */
  nextDisabled?: boolean;
  /** Accessible label for the left button. */
  prevAriaLabel?: string;
  /** Accessible label for the right button. */
  nextAriaLabel?: string;
  /** Additional classes for the root container. */
  className?: string;
  /** Additional classes for the center value. */
  valueClassName?: string;
}


/**
 * A compact `< {info} >` stepper/picker component.
 *
 * @example
 * ```tsx
 * import { useState } from "react";
 * import { TwoSidePicker } from "@/shared/ui";
 *
 * const OPTIONS = ["Day", "Week", "Month"];
 *
 * export function PeriodPickerExample() {
 *   const [index, setIndex] = useState(0);
 *
 *   return (
 *     <TwoSidePicker
 *       value={OPTIONS[index]}
 *       onPrev={() => setIndex((i) => Math.max(0, i - 1))}
 *       onNext={() => setIndex((i) => Math.min(OPTIONS.length - 1, i + 1))}
 *       prevDisabled={index === 0}
 *       nextDisabled={index === OPTIONS.length - 1}
 *       prevAriaLabel="Previous period"
 *       nextAriaLabel="Next period"
 *     />
 *   );
 * }
 * ```
 */
export function TwoSidePicker({
  value,
  onPrev,
  onNext,
  prevDisabled = false,
  nextDisabled = false,
  prevAriaLabel = "Previous",
  nextAriaLabel = "Next",
  className,
  valueClassName,
}: TwoSidePickerProps) {
  const navButtonClass =
    "inline-flex size-7 " +
    "items-center justify-center " +
    "rounded-md text-muted-foreground transition-colors " +
    "hover:bg-accent hover:text-accent-foreground focus-visible:outline-none " +
    "focus-visible:ring-2 focus-visible:ring-ring " +
    "disabled:pointer-events-none disabled:opacity-40";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-lg p-1 text-card-foreground",
        className,
      )}
    >
      <button
        type="button"
        onClick={onPrev}
        disabled={prevDisabled}
        aria-label={prevAriaLabel}
        className={navButtonClass}
      >
        <ChevronLeft className="size-4" />
      </button>

      <div
        className={cn(
          "min-w-20 px-2 text-center text-sm font-medium text-foreground select-none",
          valueClassName,
        )}
      >
        {value}
      </div>

      <button
        type="button"
        onClick={onNext}
        disabled={nextDisabled}
        aria-label={nextAriaLabel}
        className={navButtonClass}
      >
        <ChevronRight className="size-4" />
      </button>
    </div>
  );
}
