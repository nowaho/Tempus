import {
  SettingsSwitch,
  TimerTextSize,
  TimerWindowSettings,
} from "@/features/settings";

/** Settings that affect which parts of the fullscreen session timer are visible. */
export function SessionsPreference() {
  return (
    <>
      <SettingsSwitch option={"showTimerControls"} />
      <SettingsSwitch option={"showForm"} />
      <SettingsSwitch option={"showPauseDuration"} />
      <SettingsSwitch option={"selectFirstActiveSession"} />
      <SettingsSwitch option={"showSidebarInSessionsFullscreen"} />
      <TimerTextSize />
      <TimerWindowSettings />
    </>
  );
}
