import { useState } from "react";
import type { Activity } from "@/entities/Activity";
import { useActivityCreate } from "@/entities/Activity";
import { SearchField } from "@/shared/ui";
import {
  ActivitiesContent,
  ActivitiesHeader,
  ActivitiesLayout,
} from "./ui/ActivitiesLayout";
import { ActivityPlus } from "./ui/ActivityPlus";
import { ActivitiesItems } from "./ui/ActivitiesItem";
import { ActivityEditDialog } from "./ui/ActivityEditDialog";
import { ActivityDeleteDialog } from "./ui/ActivityDeleteDialog";

function ActivityPage() {
  const [createOpen, setCreateOpen] = useState(false);
  const [editing, setEditing] = useState<Activity | null>(null);
  const [deleting, setDeleting] = useState<Activity | null>(null);
  const createActivity = useActivityCreate();

  return (
    <ActivitiesLayout>
      <ActivitiesHeader>
        <div className="min-w-0 w-full max-w-[280px]">
          <SearchField placeholder="Search activities…" />
        </div>
        <ActivityPlus
          createActivity={createActivity}
          open={createOpen}
          setOpen={setCreateOpen}
        />
      </ActivitiesHeader>

      <ActivitiesContent>
        <ActivitiesItems onEdit={setEditing} onDelete={setDeleting} />
      </ActivitiesContent>

      <ActivityEditDialog
        activity={editing}
        open={Boolean(editing)}
        onOpenChange={(open) => {
          if (!open) setEditing(null);
        }}
      />
      <ActivityDeleteDialog
        activity={deleting}
        open={Boolean(deleting)}
        onOpenChange={(open) => {
          if (!open) setDeleting(null);
        }}
      />
    </ActivitiesLayout>
  );
}

export const Component = ActivityPage;
