import { twMerge } from "tailwind-merge";
import { FocusTimer, useFocusTimer } from "@ren/features/focus/focusTimer";
import { SessionActivitySelect } from "@ren/features/focus/sessionActivity";
import { SessionSwitcher } from "@ren/features/focus/sessionSwitcher";
import { SessionTimerControls } from "@ren/features/focus/sessionTimerControls";
import { MiniFocusTimerForm } from "./MiniFocusTimerForm";

export function MiniFocusTimer({ className }: { className?: string }) {
  const timer = useFocusTimer();

  return (
    <section
      className={twMerge(
        "relative flex w-full min-h-[400px] flex-row items-center justify-around gap-5 p-[20px]",
        className,
      )}
    >
      <FocusTimer.Root
        state={timer}
        className="relative flex w-fit flex-col items-center gap-5"
      >
        <SessionSwitcher
          className={
            timer.isRunning
              ? "absolute top-0 left-full ml-5"
              : "absolute -top-20 left-1/2 -translate-x-1/2"
          }
        />
        <FocusTimer.Title />
        <FocusTimer.Display
          className={timer.isRunning ? "text-[90px]" : "text-[64px]"}
        />
        <FocusTimer.PauseDuration className="absolute top-40" />
        <SessionActivitySelect />
        <SessionTimerControls />
      </FocusTimer.Root>
      {!timer.isRunning && <MiniFocusTimerForm />}
    </section>
  );
}
