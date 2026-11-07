import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "@ren/shared/ui/shadcn/button";

interface SidebarSizeToggleProps {
  compact: boolean;
  onToggle: () => void;
}

export function SidebarSizeToggle({
  compact,
  onToggle,
}: SidebarSizeToggleProps) {
  const label = compact ? "Expand sidebar" : "Collapse sidebar";
  const ToggleIcon = compact ? PanelLeftOpen : PanelLeftClose;

  return (
    <Button
      variant="ghost"
      size="none"
      onClick={onToggle}
      aria-label={label}
      aria-expanded={!compact}
      title={label}
      className={`w-full shrink-0 rounded-lg py-2 gap-5 ${compact ? "justify-center px-0" : "justify-start px-4"}`}
    >
      <ToggleIcon size={20} />
      {!compact && <span>{label}</span>}
    </Button>
  );
}
