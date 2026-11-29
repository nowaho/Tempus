import { useId } from "react";
import { usePreference } from "@/shared/model/preferences";
import { Label } from "@/shared/ui/shadcn/label";
import { Switch } from "@/shared/ui/shadcn/switch";

const displayPreferences = [
  {
    preference: "showSidebarInSessionsFullscreen",
    label: "Show sidebar in Sessions fullscreen",
  },
  { preference: "showForm", label: "Show session form" },
  { preference: "showTimerControls", label: "Show pause, resume, and stop buttons" },
] as const;

export function SessionDisplayPreferences() {
  return (
    <div className="grid gap-4">
      {displayPreferences.map((option) => (
        <DisplayPreferenceSwitch key={option.preference} {...option} />
      ))}
    </div>
  );
}

function DisplayPreferenceSwitch({ preference, label }: (typeof displayPreferences)[number]) {
  const id = useId();
  const [visible, setVisible] = usePreference("sessions", preference);

  return (
    <div className="flex items-center justify-between gap-4">
      <Label htmlFor={id} className="text-base font-semibold">
        {label}
      </Label>
      <Switch id={id} checked={visible} onCheckedChange={setVisible} />
    </div>
  );
}
