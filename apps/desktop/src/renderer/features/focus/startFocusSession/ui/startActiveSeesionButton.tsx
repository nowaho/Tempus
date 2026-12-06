import type {ButtonHTMLAttributes} from "react";
import { Button, Icon } from "@/shared/ui";

export interface StartActiveButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "icon" | "bth"
}

export function StartActiveButton({variant = "bth", ...props}: StartActiveButtonProps) {
  if (variant === "icon") {
    return (
      <Button type="submit" size="md" className="w-full" {...props}>
        Start session
      </Button>
    )
  }
  if (variant === "bth") {
    return (
      <Button className="mt-auto w-full gap-3 font-bold" type="submit" size="md" {...props}>
        <Icon name="PlusIcon" /> <span>Start focus</span>
      </Button>
    )
  }
}