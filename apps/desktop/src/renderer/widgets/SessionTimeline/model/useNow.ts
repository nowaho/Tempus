import { useEffect, useState } from "react";

/** Current timestamp, refreshed every second and whenever the window gains focus. */
export function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    const update = () => setNow(Date.now());
    const interval = window.setInterval(update, intervalMs);
    window.addEventListener("focus", update);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", update);
    };
  }, [intervalMs]);

  return now;
}
