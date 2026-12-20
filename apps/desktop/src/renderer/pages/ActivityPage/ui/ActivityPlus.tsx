import { useActivityCreate } from "@/entities/Activity";
import { ActivityForm } from "@/features/ActivityForm";
import { showNotification } from "@/shared/model/notification";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Icon,
} from "@/shared/ui";

interface ActivityPlusProps {
  createActivity: ReturnType<typeof useActivityCreate>;
  open: boolean;
  setOpen: (open: boolean) => void;
  iconClassName?: string;
}

export function ActivityPlus({
  createActivity,
  open,
  setOpen,
  iconClassName,
}: ActivityPlusProps) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="none"
          className="size-[46px] rounded-2xl border-border bg-surface text-base font-normal text-foreground shadow-[var(--shadow-sticky)] hover:bg-[var(--secondary)]"
          aria-label="New activity"
          title="New activity"
        >
          <Icon name="PlusIcon" className={iconClassName} />
        </Button>
      </DialogTrigger>
      <DialogContent className="border-0 p-0">
        <DialogTitle className="sr-only">Create activity</DialogTitle>
        <DialogDescription className="sr-only">
          Set the name, icon, color and planned time for your activity.
        </DialogDescription>
        <ActivityForm
          onSubmit={async (values) => {
            try {
              await createActivity.mutateAsync({
                name: values.name,
                icon: values.icon,
                color: values.color,
                description: values.description,
                plannedMinutes: values.plannedMinutes,
              });
              setOpen(false);
              showNotification({
                title: "Activity created",
                message: values.name,
                type: "success",
              });
            } catch (submitError) {
              showNotification({
                title: "Could not create activity",
                message:
                  submitError instanceof Error
                    ? submitError.message
                    : "Unknown error",
                type: "error",
              });
            }
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
