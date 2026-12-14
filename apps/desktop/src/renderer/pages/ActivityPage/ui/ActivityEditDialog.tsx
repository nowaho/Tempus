import type { Activity } from "@/entities/Activity";
import { useActivityUpdate } from "@/entities/Activity";
import { ActivityForm, type FormValues } from "@/features/ActivityForm";
import { showNotification } from "@/shared/model/notification";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/shared/ui";

interface ActivityEditDialogProps {
  activity: Activity | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ActivityEditDialog({
  activity,
  open,
  onOpenChange,
}: ActivityEditDialogProps) {
  const updateActivity = useActivityUpdate();

  const handleSubmit = async (values: FormValues) => {
    if (!activity) return;

    try {
      await updateActivity.mutateAsync({
        id: activity.id,
        dto: {
          name: values.name,
          icon: values.icon,
          color: values.color,
          description: values.description,
          plannedMinutes: values.plannedMinutes,
        },
      });
      onOpenChange(false);
      showNotification({
        title: "Activity updated",
        message: values.name,
        type: "success",
      });
    } catch (submitError) {
      showNotification({
        title: "Could not update activity",
        message:
          submitError instanceof Error ? submitError.message : "Unknown error",
        type: "error",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-0 p-0">
        <DialogTitle className="sr-only">Edit activity</DialogTitle>
        <DialogDescription className="sr-only">
          Update the name, icon, color and planned time of your activity.
        </DialogDescription>
        {activity && (
          <ActivityForm
            key={activity.id}
            activity={activity}
            onSubmit={handleSubmit}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
