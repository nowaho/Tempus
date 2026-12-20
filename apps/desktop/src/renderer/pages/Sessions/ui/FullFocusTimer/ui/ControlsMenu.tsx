import { PictureInPicture2 } from "lucide-react";
import { SessionSwitcher } from "@/features/focus/sessionSwitcher";
import { FullscreenToggle } from "@/features/fullscreenToggle";
import { Button } from "@/shared/ui";
import { windowMenu } from "@/shared/ipc/window";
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
      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label="Open mini timer"
        title="Open mini timer"
        onClick={() => windowMenu.openTimerWindow()}
        className="size-12 rounded-xl bg-[var(--background)] text-foreground [&_svg]:size-6"
      >
        <PictureInPicture2 aria-hidden="true" />
      </Button>
      <FormVisibleSwitcher />
      <TimerSettingsDialog />
    </div>
  );
}
