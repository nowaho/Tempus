import { useState } from "react";
import {
  ActivityCard,
  useActivities,
  useActivityCreate,
} from "@/entities/Activity";
import { ActivityForm } from "@/features/ActivityForm";
import { showNotification } from "@/shared/model/notification";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui";
import { ActivityPageHeader } from "./index";

function ActivityPage() {
  const [open, setOpen] = useState(false);
  const { data, isPending, isError, error } = useActivities(0);
  const createActivity = useActivityCreate();

  return (
    <section
      className="flex w-full min-w-0 flex-col gap-6"
      aria-labelledby="activities-title"
    >
      <ActivityPageHeader
        title="Activities"
        subtitle="Plan your time and track your progress."
        action={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="white" size="md">
                + New activity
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
        }
      />
      {isPending && (
        <p className="text-sm text-muted-foreground">Loading activities…</p>
      )}
      {isError && (
        <p role="alert" className="text-sm text-destructive">
          {error?.message ?? "Could not load activities."}
        </p>
      )}
      {data && (
        <div className="grid lg:grid-cols-3 w-full gap-4 gap-x-6 sm:grid-cols-2">
          {data.items.map((activity) => (
            <ActivityCard key={activity.id} {...activity} />
          ))}
        </div>
      )}
    </section>
  );
}

export const Component = ActivityPage;
