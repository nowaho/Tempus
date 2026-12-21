import { useState } from "react";
import type { Activity } from "@/entities/Activity";
import { useDebouncer } from "@/shared/lib/hooks/useDebouncer";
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
import { motion } from "framer-motion";

function ActivityPage() {
  const [createOpen, setCreateOpen] = useState(false);
  const [editing, setEditing] = useState<Activity | null>(null);
  const [deleting, setDeleting] = useState<Activity | null>(null);
  const [search, setSearch] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const { schedule: scheduleSearch } = useDebouncer((value: string) => {
    setSearchQuery(value);
  }, 300);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full flex flex-col min-w-0"
    >
      <ActivitiesLayout>
        <ActivitiesHeader>
          <div className="min-w-0 w-full max-w-[280px]  shadow-[var(--shadow-sticky)]">
            <SearchField
              placeholder="Search activities…"

              value={search}
              onChange={(event) => {
                const value = event.target.value;
                setSearch(value);
                scheduleSearch(value);
              }}
            />
          </div>
          <ActivityPlus
            open={createOpen}
            setOpen={setCreateOpen}
          />
        </ActivitiesHeader>

        <ActivitiesContent>
          <ActivitiesItems
            search={searchQuery}
            onEdit={setEditing}
            onDelete={setDeleting}
          />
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
    </motion.div>
  );
}

export const Component = ActivityPage;
