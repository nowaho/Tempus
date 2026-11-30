import { useSelector } from "react-redux";
import { selectCurrentSession } from "@/entities/Session";
import { usePreference } from "@/shared/model/preferences";
import { FullFocusForm } from "./ui/FullFocusForm";
import { MainLayout, TimerFocus } from "./ui/FullFocusTimerParts";
import { ControlsMenu } from "./ui/ControlsMenu";

export function FullFocusTimer() {
  const session = useSelector(selectCurrentSession);
  const [showForm] = usePreference("sessions", "showForm");

  return (
    <MainLayout >
      <TimerFocus />
      {showForm && (
        <FullFocusForm key={session?.id ?? "new-session"} session={session} />
      )}
      <ControlsMenu />
    </MainLayout>
  );
}
