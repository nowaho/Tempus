import { twMerge } from "tailwind-merge";
import { FocusTimer, useFocusTimer } from "@ren/features/focus/focusTimer";
import { SessionTimerControls } from "@ren/features/focus/sessionTimerControls";
import { Button } from "@ren/shared/ui/shadcn/button";
import { PanelRightClose, PanelRightOpen } from "lucide-react";

interface MainLayout {
  className?: string;
  children?: React.ReactNode;
}

export function MainLayout({ className, children }: MainLayout) {
  return (
    <section
      className={twMerge(
        "flex flex-col items-stretch gap-6 lg:flex-row lg:items-center",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function TimerFocus() {
  const timer = useFocusTimer();

  return (
    <FocusTimer.Root
      state={timer}
      className="@container relative flex h-screen min-w-0 flex-1 flex-col items-center justify-center gap-3"
    >
      <FocusTimer.Display
        className={
          "text-[min(16cqw,8rem)] leading-none"
        }
      />
      <FocusTimer.PauseDuration />
      <SessionTimerControls />
    </FocusTimer.Root>
  );
}

export function FormVisibleSwitcher({ showForm, setShowForm, }: {
  showForm: boolean;
  setShowForm: (visible: boolean) => void;
}) {
  const label = showForm ? "Hide form" : "Show form";
  const Icon = showForm ? PanelRightClose : PanelRightOpen;

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      aria-label={label}
      aria-expanded={showForm}
      title={label}
      onClick={() => setShowForm(!showForm)}
      className="size-12 rounded-xl bg-[var(--custom-gray-800)] text-foreground [&_svg]:size-6"
    >
      <Icon aria-hidden="true" />
    </Button>
  );
}