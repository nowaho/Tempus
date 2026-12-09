import { mockActivities } from "@/entities/Activity";
import { useCurrentSession, useSessionUpdate } from "@/entities/Session";
import { ActivitySelectInput } from "@/entities/Activity";

export function SessionActivitySelect({ className }: { className?: string }) {
  const session = useCurrentSession();
  const updateSession = useSessionUpdate();
  if (!session || session.endedAt !== null) return null;

  return (
    <ActivitySelectInput
      variant="inline"
      activities={mockActivities}
      value={session.activity?.id ?? ""}
      onValueChange={(activityId) => {
        const activity = activityId
          ? mockActivities.find((option) => option.id === activityId)
          : null;
        if (activity === undefined) return;
        updateSession.mutate({
          id: session.id,
          data: { activityId: activity?.id ?? null },
        });
      }}
      ariaLabel="Session activity"
      placeholder="Select Activity"
      triggerClassName={className}
    />
  );
}
