import type { Activity } from "@/entities/Activity";
import { useActivitiesDelete } from "@/entities/Activity";
import { showNotification } from "@/shared/model/notification";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/shared/ui";

interface ActivityDeleteDialogProps {
  activity: Activity | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ActivityDeleteDialog({
  activity,
  open,
  onOpenChange,
}: ActivityDeleteDialogProps) {
  const deleteActivity = useActivitiesDelete();

  const handleDelete = async () => {
    if (!activity) return;

    try {
      await deleteActivity.mutateAsync(activity.id);
      onOpenChange(false);
      showNotification({
        title: "Activity deleted",
        message: activity.name,
        type: "success",
      });
    } catch (deleteError) {
      showNotification({
        title: "Could not delete activity",
        message:
          deleteError instanceof Error ? deleteError.message : "Unknown error",
        type: "error",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-0 p-0">
        <DialogTitle className="sr-only">Delete activity</DialogTitle>
        <DialogDescription className="sr-only">
          Confirm that you want to delete this activity.
        </DialogDescription>
        <div className="flex flex-col gap-6 p-6 sm:p-8">
          <header className="space-y-2">
            <h2 className="text-2xl font-bold">Delete activity</h2>
            <p className="text-sm text-muted-foreground">
              Are you sure you want to delete{" "}
              <span className="font-bold text-foreground">
                {activity?.name ?? "this activity"}
              </span>
              ? This cannot be undone.
            </p>
          </header>
          <footer className="flex items-center justify-end gap-3">
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
              className="rounded-xl px-5 py-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={handleDelete}
              disabled={deleteActivity.isPending}
              className="rounded-xl px-5 py-3 text-sm font-semibold disabled:cursor-wait"
            >
              {deleteActivity.isPending ? "Deleting…" : "Delete activity"}
            </Button>
          </footer>
        </div>
      </DialogContent>
    </Dialog>
  );
}
