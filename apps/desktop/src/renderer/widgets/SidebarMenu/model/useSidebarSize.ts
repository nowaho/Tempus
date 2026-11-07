import { useState } from "react";

const STORAGE_KEY = "tempus.sidebar.compact";

export function useSidebarSize() {
  const [compact, setCompact] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });

  const toggleSize = () => {
    const next = !compact;
    setCompact(next);
    try {
      localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // The sidebar still works when storage is unavailable.
    }
  };

  return { compact, toggleSize };
}
