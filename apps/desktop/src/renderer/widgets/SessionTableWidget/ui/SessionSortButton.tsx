import { ArrowUpDown } from "lucide-react";
import type { SessionSortField } from "shared/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui";
import { SESSION_SORT_OPTIONS } from "../model/sessionSort";

interface SessionSortButtonProps {
  value: SessionSortField;
  onChange: (field: SessionSortField) => void;
  disabled?: boolean;
}

export function SessionSortButton({
  value,
  onChange,
  disabled,
}: SessionSortButtonProps) {
  return (
    <Select
      value={value}
      disabled={disabled}
      onValueChange={(nextValue) => onChange(nextValue as SessionSortField)}
    >
      <SelectTrigger
        aria-label="Sort sessions"
        title="Sort sessions"
        className="h-auto w-auto gap-1 rounded-lg border-0 bg-transparent p-2 font-bold text-foreground shadow-none hover:bg-accent focus-visible:border-transparent focus-visible:ring-2 focus-visible:ring-ring [&_svg]:text-current"
      >
        <ArrowUpDown size={18} aria-hidden="true" />
        <SelectValue className="sr-only" />
      </SelectTrigger>
      <SelectContent
        position="popper"
        align="end"
        sideOffset={4}
        className="min-w-44 rounded-lg border-border p-1"
      >
        {SESSION_SORT_OPTIONS.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            className="cursor-pointer rounded px-3 py-2 text-sm"
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
