import { ArrowDown, ArrowUp } from "lucide-react";
import type { SortDirection } from "shared/types";
import { Button } from "@/shared/ui";

interface SessionSortDirectionButtonProps {
  direction: SortDirection;
  onToggle: () => void;
  disabled?: boolean;
}

export function SessionSortDirectionButton({
  direction,
  onToggle,
  disabled,
}: SessionSortDirectionButtonProps) {
  const isAscending = direction === "asc";
  const label = isAscending ? "Sort ascending" : "Sort descending";

  return (
    <Button
      variant="ghost"
      size="none"
      className="rounded-lg p-2 font-bold"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onToggle}
    >
      {isAscending ? (
        <ArrowUp size={18} aria-hidden="true" />
      ) : (
        <ArrowDown size={18} aria-hidden="true" />
      )}
    </Button>
  );
}
