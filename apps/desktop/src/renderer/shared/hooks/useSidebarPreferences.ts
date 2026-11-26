import { useSyncExternalStore } from "react";

const STORAGE_KEY = "showSidebarInSessionsFullscreen";
const preferenceListeners = new Set<() => void>();

function subscribeToSidebarPreference(listener: () => void) {
  preferenceListeners.add(listener);
  return () => {
    preferenceListeners.delete(listener);
  };
}

function readShowSidebarPreference() {
  return localStorage.getItem(STORAGE_KEY) === "true";
}

function setShowSidebarInSessionsFullscreen(show: boolean) {
  localStorage.setItem(STORAGE_KEY, String(show));
  // The storage event does not fire in the window that made the change.
  preferenceListeners.forEach((listener) => listener());
}

export function useSidebarPreferences() {
  const isShowSidebarInSessionsFullscreen = useSyncExternalStore(
    subscribeToSidebarPreference,
    readShowSidebarPreference,
  );

  return { isShowSidebarInSessionsFullscreen, setShowSidebarInSessionsFullscreen };
}
