import { useNavigate } from "react-router-dom";
import { twMerge } from "tailwind-merge";
import { FocusTimer, useFocusTimer } from "@/features/focus/focusTimer";
import { SessionActivitySelect } from "@/features/focus/sessionActivity";
import { SessionSwitcher } from "@/features/focus/sessionSwitcher";
import { SessionTimerControls } from "@/features/focus/sessionTimerControls";
import { useStartFocusSession } from "@/features/focus/startFocusSession";
import { ROUTES } from "@/shared/model/routes";
import { Button, Icon } from "@/shared/ui";

export function MiniFocusTimer({ className }: { className?: string }) {
  const timer = useFocusTimer();
  const startFocusSession = useStartFocusSession();
  const navigate = useNavigate();

  const handleStart = () => {
    startFocusSession();
    navigate(ROUTES.SESSIONS);
  };

  return (
    <section
      className={twMerge(
        "relative flex min-h-[400px] w-full flex-col items-center justify-center p-[20px]",
        className,
      )}
    >
      <FocusTimer.Root
        state={timer}
        className={`relative flex w-full flex-col items-center ${timer.isRunning ? "gap-5" : "gap-23"} `}
      >
        <SessionSwitcher className="absolute top-0 right-0" />
        <FocusTimer.Title />
        <FocusTimer.Display
          className={` ${timer.isRunning ? "text-[90px]" : "text-[64px]"} leading-[0.9]`}
        />
        <FocusTimer.PauseDuration />

        {timer.isRunning ? (
          <>
            <SessionActivitySelect />
            <SessionTimerControls />
          </>
        ) : (
          <Button size="md" onClick={handleStart}>
            <Icon name="PlusIcon" /> Start focus
          </Button>
        )}
      </FocusTimer.Root>
    </section>
  );
}
