import type { Activity } from "@/entities/Activity";
import { ActivityCard, useActivities } from "@/entities/Activity";

interface ActivitiesItemsProps {
  onEdit?: (activity: Activity) => void;
  onDelete?: (activity: Activity) => void;
}

export function ActivitiesItems({ onEdit, onDelete }: ActivitiesItemsProps) {
  const { data, isPending, isError, error } = useActivities();

  if (isPending) {
    return <p className="text-sm text-muted-foreground">Loading activities…</p>;
  }

  if (isError) {
    return (
      <p role="alert" className="text-sm text-destructive">
        {error?.message ?? "Could not load activities."}
      </p>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <>
      {data.items.map((activity) => (
        <ActivityCard
          key={activity.id}
          activity={activity}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </>
  );
}
