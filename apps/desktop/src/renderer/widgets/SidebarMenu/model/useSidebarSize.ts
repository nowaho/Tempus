import { usePreference } from "@/shared/model/preferences";

export function useSidebarSize() {
  const [compact, setCompact] = usePreference("sidebar", "compact");

  return { compact, toggleSize: () => setCompact(!compact) };
}
