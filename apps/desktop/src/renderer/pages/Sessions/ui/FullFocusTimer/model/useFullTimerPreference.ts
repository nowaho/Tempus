import { usePreference } from "@/shared/model/preferences";

export function useFullTimerPreference() {
  const [timerTextSize] = usePreference("sessions", "timerTextSize");
  const [showPauseDuration] = usePreference("sessions", "showPauseDuration");
  const [showTimerControls] = usePreference("sessions", "showTimerControls");

  return {
    timerTextSize,
    showPauseDuration,
    showTimerControls,
  };
}
