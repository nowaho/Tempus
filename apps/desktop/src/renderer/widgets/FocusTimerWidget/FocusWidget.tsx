import { useFocusWidget } from "./model/useFocusWidget";
import { FocusSessionForm, FocusTimer } from "@ren/features/focusSession";
import { FocusWidgetLayout } from "./ui/FocusWidgetLayout";

export function FocusWidget({ className }: { className?: string }) {
  const { timer, actions } = useFocusWidget();

  return (
    <FocusWidgetLayout className={className}>
      <FocusTimer.Root
        state={timer}
        actions={actions}
        controls={<FocusTimer.SessionControl />}
      >
        <FocusTimer.Title />
        <FocusTimer.Display />
        <FocusTimer.PauseDuration />
        <FocusTimer.Activity />
        <FocusTimer.Controls />
      </FocusTimer.Root>
      {!timer.isRunning && <FocusSessionForm />}
    </FocusWidgetLayout>
  );
}
