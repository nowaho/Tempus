import { SessionSwitcher } from "@/features/focus/sessionSwitcher";
import { FullscreenToggle } from "@/features/focus/fullscreenToggle";
import { FormVisibleSwitcher } from "./FullFocusTimerParts";
import { TimerSettingsDialog } from "./TimerSettingsDialog";

interface ControlsMenuProps {
  setShowForm: (visible: boolean) => void
  isShowForm: boolean
}

export function ControlsMenu({ setShowForm, isShowForm }: ControlsMenuProps) {
  return (
    <div
      role="group"
      aria-label="Focus timer controls"
      className="inline-flex w-fit flex-col items-center gap-2
      rounded-2xl border border-border  p-2 "
    >
      <SessionSwitcher />
      <FullscreenToggle />
      <FormVisibleSwitcher setShowForm={setShowForm} showForm={isShowForm} />
      <TimerSettingsDialog />
    </div>
  );
}
