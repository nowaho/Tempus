import { SessionDisplayPreferences } from "@/features/settings/sessionDisplayPreferences";

/** Collects settings sections for the standalone Settings page. */
export function SettingsPreferences() {
  return (
    <div className="divide-y divide-border">
      <SessionDisplayPreferences />
    </div>
  );
}
