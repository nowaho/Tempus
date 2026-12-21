import { useActivityCreate } from "@/entities/Activity";
import { showNotification } from "@/shared/model/notification";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/shared/ui";
import { ActivityForm } from "../ActivityForm";
import type { FormValues } from "../model/activityFormSchema";

interface CreateActivityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateActivityDialog({
  open,
  onOpenChange,
}: CreateActivityDialogProps) {
  const createActivity = useActivityCreate();

  const handleSubmit = async (values: FormValues) => {
    try {
      await createActivity.mutateAsync({
        name: values.name,
        icon: values.icon,
        color: values.color,
        description: values.description,
        plannedMinutes: values.plannedMinutes,
      });
      onOpenChange(false);
      showNotification({
        title: "Activity created",
        message: values.name,
        type: "success",
      });
    } catch (submitError) {
      showNotification({
        title: "Could not create activity",
        message:
          submitError instanceof Error ? submitError.message : "Unknown error",
        type: "error",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-0 p-0">
        <DialogTitle className="sr-only">Create activity</DialogTitle>
        <DialogDescription className="sr-only">
          Set the name, icon, color and planned time for your activity.
        </DialogDescription>
        <ActivityForm onSubmit={handleSubmit} />
      </DialogContent>
    </Dialog>
  );
}
