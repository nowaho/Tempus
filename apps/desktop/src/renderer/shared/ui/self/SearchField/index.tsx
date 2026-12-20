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
        "group relative flex h-[46px] w-full items-center rounded-2xl border border-border bg-surface transition-colors duration-200 hover:border-[var(--foreground-secondary)] hover:bg-[var(--secondary)] focus-within:border-[var(--foreground-secondary)] has-[input:disabled]:opacity-50",
        containerClassName,
      )}
    >
      <Search
        size={18}
        strokeWidth={2}
        aria-hidden
        className="pointer-events-none absolute left-4 shrink-0 text-[var(--foreground-secondary)] transition-colors duration-200 group-hover:text-foreground"
      />
      <input
        type="search"
        placeholder={placeholder}
        className={cn(
          "h-full w-full min-w-0 bg-transparent px-10 text-center text-base font-normal text-[var(--foreground-secondary)] outline-none transition-colors duration-200 placeholder:text-[var(--foreground-secondary)] group-hover:text-foreground group-hover:placeholder:text-foreground focus:text-foreground [&::-webkit-search-cancel-button]:hidden",
          className,
        )}
        {...props}
      />
    </div>
  );
}