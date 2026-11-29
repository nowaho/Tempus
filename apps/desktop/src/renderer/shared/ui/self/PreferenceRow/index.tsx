import { useId, type ReactNode } from "react";
import { cn } from "@/shared/lib/utils";
import { Label } from "@/shared/ui/shadcn/label";

interface PreferenceRowProps {
  title: string;
  description: string;
  className?: string;
  children: (controlProps: { id: string; "aria-describedby": string }) => ReactNode;
}

export function PreferenceRow({ title, description, className, children }: PreferenceRowProps) {
  const id = useId();
  const descriptionId = `${id}-description`;

  return (
    <div
      className={cn(
        "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 py-4",
        className,
      )}
    >
      <div>
        <Label htmlFor={id} className="block text-base leading-5 font-semibold">
          {title}
        </Label>
        <p id={descriptionId} className="mt-1 text-sm leading-5 text-muted-foreground">
          {description}
        </p>
      </div>
      <div className="justify-self-end">{children({ id, "aria-describedby": descriptionId })}</div>
    </div>
  );
}
