import { SessionsPreference } from "@/widgets/SessionsPreference";

/** Collects settings sections for the standalone Settings page. */
export function SettingsPreferences() {
  return (
    <div className="divide-y divide-border ">
      <SessionsPreference />
    </div>
  );
}
