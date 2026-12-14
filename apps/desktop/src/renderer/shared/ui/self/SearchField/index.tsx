import type { ComponentProps } from "react";
import { Search } from "lucide-react";
import { cn } from "@/shared/lib/utils";

export interface SearchFieldProps
  extends Omit<ComponentProps<"input">, "type"> {
  containerClassName?: string;
}

export function SearchField({ className, containerClassName, placeholder = "Search…", ...props }: SearchFieldProps) {
  return (
    <div
      className={cn(
        "group glass-effect flex h-10 w-full items-center gap-2.5 rounded-full bg-[var(--custom-gray-700)]/30 px-4 transition-colors duration-200 hover:border-[var(--custom-gray-400)] focus-within:border-[var(--custom-gray-400)] has-[input:disabled]:opacity-50",
        containerClassName,
      )}
    >
      <Search
        size={18}
        strokeWidth={2.5}
        aria-hidden
        className="shrink-0 text-[var(--custom-gray-400)] transition-colors duration-200 group-hover:text-[var(--custom-gray-300)]"
      />
      <input
        type="search"
        placeholder={placeholder}
        className={cn(
          "h-full w-full min-w-0 bg-transparent text-sm font-bold text-foreground outline-none transition-colors duration-200 placeholder:font-bold placeholder:text-[var(--custom-gray-400)] group-hover:text-white group-hover:placeholder:text-white [&::-webkit-search-cancel-button]:hidden",
          className,
        )}
        {...props}
      />
    </div>
  );
}