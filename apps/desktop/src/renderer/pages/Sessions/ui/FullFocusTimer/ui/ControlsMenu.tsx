import { SessionSwitcher } from "@/features/focus/sessionSwitcher";
import { FullscreenToggle } from "@/features/focus/fullscreenToggle";
import { FormVisibleSwitcher } from "./FullFocusTimerParts";
import { TimerSettingsDialog } from "./TimerSettingsDialog";

export function ControlsMenu() {
  return (
    <div
      role="group"
      aria-label="Focus timer toolbar"
      className="inline-flex w-fit flex-col items-center gap-2
      rounded-2xl border border-border  p-2 "
    >
      <SessionSwitcher />
      <FullscreenToggle />
      <FormVisibleSwitcher />
      <TimerSettingsDialog />
    </div>
  );
}
