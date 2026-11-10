import { FocusTimer, useFocusTimer } from "@ren/features/focusTimer";
import { FocusForm } from "@ren/features/focusForm";
import { FocusWidgetLayout } from "./ui/FocusWidgetLayout";

export function FocusWidget({ className }: { className?: string }) {
  const { timer, actions } = useFocusTimer();

  return (
    <FocusWidgetLayout className={className}>
      <FocusTimer.Root
        state={timer}
        actions={actions}
        className="relative flex w-fit flex-col items-center gap-5"
        controls={
          <FocusTimer.SessionControl
            className={
              timer.isRunning
                ? "absolute top-0 left-full ml-5"
                : "absolute -top-12 left-1/2 -translate-x-1/2"
            }
          />
        }
      >
        <FocusTimer.Title />
        <FocusTimer.Display
          className={timer.isRunning ? "text-[90px]" : "text-[64px]"}
        />
        <FocusTimer.PauseDuration className="absolute top-40" />
        <FocusTimer.Activity />
        <FocusTimer.TimerControls />
      </FocusTimer.Root>
      {!timer.isRunning && <FocusForm />}
    </FocusWidgetLayout>
  );
}
