import { twMerge } from "tailwind-merge";
import { TimerTextSize } from "@/features/focus/timerTextSize";
import { FocusTimer, useFocusTimer } from "@/features/focus/focusTimer";
import { SessionTimerControls } from "@/features/focus/sessionTimerControls";
import { usePreference } from "@/shared/model/preferences";
import { Button } from "@/shared/ui/shadcn/button";
import { PanelRightClose, PanelRightOpen } from "lucide-react";
import type { Icon } from "shared/types";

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
  const [textSize] = usePreference("sessions", "timerTextSize");
  const [showTimerControls] = usePreference("sessions", "showTimerControls");

  return (
    <FocusTimer.Root
      state={timer}
      className="@container relative flex h-screen max-h-[700px] flex-1 flex-col items-center justify-center gap-3"
    >
      <TimerTextSize className="absolute top-0 right-0"/>
      <FocusTimer.Display style={{ fontSize: `${textSize}px` }} className="leading-none" />
      <FocusTimer.PauseDuration />
      {showTimerControls && <SessionTimerControls />}
    </FocusTimer.Root>
  );
}

export function FormVisibleSwitcher() {
  const [showForm, setShowForm] = usePreference("sessions", "showForm");
  const label = showForm ? "Hide form" : "Show form";
  const ToggleIcon: Icon = showForm ? PanelRightClose : PanelRightOpen;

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
      <ToggleIcon aria-hidden="true" />
    </Button>
  );
}
