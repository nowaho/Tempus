import { SESSION_TIMER_TEXT_SIZE_LIMITS, sessionPreferenceText } from "@/shared/model/preferences";
import { PreferenceItem } from "@/shared/ui/self";

const sessionDisplayPreferences = [
  "showSidebarInSessionsFullscreen",
  "showForm",
  "showTimerControls",
  "showPauseDuration",
  "timerTextSize",
] as const;

/** Settings that affect which parts of the fullscreen session timer are visible. */
export function SessionDisplayPreferences() {
  return (
    <>
      {sessionDisplayPreferences.map((preference) => (
        <PreferenceItem
          key={preference}
          group="sessions"
          preference={preference}
          {...sessionPreferenceText[preference]}
          {...(preference === "timerTextSize" ? SESSION_TIMER_TEXT_SIZE_LIMITS : {})}
        />
      ))}
    </>
  );
}
