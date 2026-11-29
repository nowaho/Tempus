import { Settings } from "lucide-react";
import { SessionDisplayPreferences } from "@/features/settings/sessionDisplayPreferences";
import { Button } from "@/shared/ui/shadcn/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/shadcn/dialog";

export function TimerSettingsDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          aria-label="Timer settings"
          title="Timer settings"
          className="size-12 rounded-xl bg-[var(--custom-gray-800)] text-foreground [&_svg]:size-6"
        >
          <Settings aria-hidden="true" />
        </Button>
      </DialogTrigger>
      <DialogContent aria-describedby={undefined}>
        <DialogTitle className="text-2xl">Timer settings</DialogTitle>
        <div className="mt-3 divide-y divide-border">
          <SessionDisplayPreferences />
        </div>
      </DialogContent>
    </Dialog>
  );
}
