import { type ComponentProps, useId } from "react";
import { Input } from "@ren/shared/ui/shadcn/input";

interface SessionTitleInputProps extends ComponentProps<typeof Input> {
  error?: string;
}

export function SessionTitleInput({
  className,
  error,
  ...props
}: SessionTitleInputProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <label htmlFor={id}>Title *</label>
      <Input
        {...props}
        id={id}
        type="text"
        placeholder="What will you focus on?"
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        className="rounded-xl bg-[#1c1c1e]"
      />
      {error && (
        <p id={errorId} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
