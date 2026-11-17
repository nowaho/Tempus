import { useSelector } from "react-redux";
import { selectCurrentSession } from "@ren/entities/Session";
import { FullFocusForm } from "./ui/FullFocusForm";
import { MainLayout, TimerFocus } from "./ui/FullFocusTimerParts";
import { ControlsMenu } from "@ren/pages/Sessions/ui/FullFocusTimer/ui/ControlsMenu";
import { useState } from "react";

export function FullFocusTimer({ className }: { className?: string }) {
  const session = useSelector(selectCurrentSession);
  const [isShowForm, setShowForm] = useState<boolean>(true)

  return (
    <MainLayout className={className}>
      <TimerFocus />
      {isShowForm &&<FullFocusForm key={session?.id ?? "new-session"} session={session} />}
      <ControlsMenu setShowForm={setShowForm} isShowForm={isShowForm}/>
    </MainLayout>
  );
}
