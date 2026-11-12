import type { ComponentProps } from "react";
import { Textarea } from "@ren/shared/ui/shadcn/textarea.tsx";

export interface SessionTextInputProps extends ComponentProps<typeof Textarea> {
  className?: string;
}

export function SessionTextInput({
  className,
  ...props
}: SessionTextInputProps) {
  return (
    <div className={className}>
      <label htmlFor="description">Description</label>
      <Textarea
        id="description"
        rows={3}
        placeholder="What will you focus on?"
        {...props}
        className="resize-y max-h-[100px] bg-[#1c1c1e] rounded-xl"
      />
    </div>
  );
}
