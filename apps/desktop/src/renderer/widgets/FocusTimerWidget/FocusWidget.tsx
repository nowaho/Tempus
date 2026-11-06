import { useFocusWidget } from "./model/useFocusWidget";
import { FocusSessionForm, FocusTimer } from "@ren/features/focusTimer";
import { FocusWidgetLayout } from "./ui/FocusWidgetLayout";

export function FocusWidget({ className }: { className?: string }) {
  const { timerProps, showSessionForm } = useFocusWidget();

  return (
    <FocusWidgetLayout className={className}>
      <FocusTimer {...timerProps} />
      {showSessionForm && <FocusSessionForm />}
    </FocusWidgetLayout>
  );
}
