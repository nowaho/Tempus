import { useId } from "react";
import { useSidebarPreferences } from "@/shared/hooks/useSidebarPreferences";
import { Label } from "@/shared/ui/shadcn/label";
import { Switch } from "@/shared/ui/shadcn/switch";

export function SidebarFullscreenPreference() {
  const id = useId();
  const {
    isShowSidebarInSessionsFullscreen,
    setShowSidebarInSessionsFullscreen,
  } = useSidebarPreferences();

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="grid gap-1">
        <Label htmlFor={id} className="text-base font-semibold">
          Sidebar in fullscreen
        </Label>
        <p id={`${id}-description`} className="text-sm text-muted-foreground">
          Keep the sidebar visible when Sessions is in fullscreen mode.
        </p>
      </div>
      <Switch
        id={id}
        aria-describedby={`${id}-description`}
        checked={isShowSidebarInSessionsFullscreen}
        onCheckedChange={setShowSidebarInSessionsFullscreen}
      />
    </div>
  );
}
