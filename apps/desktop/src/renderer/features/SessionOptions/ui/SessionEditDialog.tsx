import type { Session } from "@/entities/Session";
import { SessionForm } from "@/features/SessionForm";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/shared/ui";

interface SessionEditDialogProps {
  session: Session;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SessionEditDialog({
  session,
  open,
  onOpenChange,
}: SessionEditDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-0 p-0">
        <DialogTitle className="sr-only">Edit session</DialogTitle>
        <DialogDescription className="sr-only">
          Update the details and times of this session.
        </DialogDescription>
        <SessionForm
          key={session.id}
          session={session}
          autoSave={false}
          onCancel={() => onOpenChange(false)}
          onSaved={() => onOpenChange(false)}
          className="lg:max-w-none"
        />
      </DialogContent>
    </Dialog>
  );
}
