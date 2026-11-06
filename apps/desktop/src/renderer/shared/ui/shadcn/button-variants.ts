import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        black: "bg-[var(--custom-gray-800)] text-foreground hover:bg-secondary",
        white:
          "bg-primary font-semibold text-primary-foreground hover:opacity-90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        timer: "rounded-xl border border-white/15 hover:bg-white/10",
        unstyled: "rounded-none font-normal whitespace-normal",
      },
      size: {
        default: "px-5 py-3 text-base",
        sm: "px-[26px] py-[7px] text-base",
        md: "px-[26px] py-[10px] text-base",
        lg: "px-7 py-4 text-xl",
        icon: "size-9",
        none: "p-0",
      },
    },
    compoundVariants: [
      {
        variant: "black",
        size: "md",
        className: "border border-[var(--custom-gray-400)]",
      },
      { variant: "white", size: "md", className: "px-5 py-3" },
    ],
    defaultVariants: { variant: "black", size: "sm" },
  },
);
