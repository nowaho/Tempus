import { ActivityCard, mockActivities } from "@/entities/Activity";
import { ActivityPageHeader } from "./index";
import { Button } from "@/shared/ui";
import { useState } from "react";
import { ActivityForm } from "@/features/ActivityForm";
import { showNotification } from "@/shared/model/notification";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui";

function ActivityPage() {
  const [open, setOpen] = useState(false);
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
                onSubmit={(data) => {
                  setOpen(false);
                  showNotification({
                    title: "Activity created",
                    message: data.name,
                    type: "success",
                  });
                }}
              />
            </DialogContent>
          </Dialog>
        }
      />
      <div className="grid lg:grid-cols-3 w-full gap-4 sm:grid-cols-2">
        {mockActivities.map((activity) => (
          <ActivityCard key={activity.id} {...activity} />
        ))}
      </div>
    </section>
  );
}

export const Component = ActivityPage;
