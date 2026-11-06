import { useFocusWidget } from "./useFocusWidget";
import {
  FocusSessionForm,
  FocusTimer,
} from "@ren/features/focusTimer";
import { FocusWidgetLayers } from "./focusWidgetLayers";

export function FocusWidget({ className }: { className?: string }) {
  const {toggleSession, endSession, isRunning, isPaused, seconds, PausedDuration, ActivityItem} = useFocusWidget()

  return (
    <FocusWidgetLayers className={className}>
      <FocusTimer
        seconds={seconds}
        activity={ActivityItem}
        onActivitySelect={() => {}}
        isRunning={isRunning}
        isPaused={isPaused}
        onPause={toggleSession}
        onResume={toggleSession}
        onStop={endSession}
        pausedDuration={PausedDuration}
      />
      {!isRunning && <FocusSessionForm />}
    </FocusWidgetLayers>
  )
}
