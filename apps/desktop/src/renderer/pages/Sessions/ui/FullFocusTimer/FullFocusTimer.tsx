import { useCurrentSession } from "@/entities/Session";
import { SessionForm } from "@/features/SessionForm";
import { usePreference } from "@/shared/model/preferences";
import { MainLayout, TimerFocus } from "./ui/FullFocusTimerParts";
import { ControlsMenu } from "./ui/ControlsMenu";

export function FullFocusTimer() {
  const session = useCurrentSession();
  const [showForm] = usePreference("sessions", "showForm");

  return (
    <MainLayout >
      <TimerFocus />
      {showForm && (
        <SessionForm key={session?.id ?? "new-session"} session={session} />
      )}
      <ControlsMenu />
    </MainLayout>
  );
}
