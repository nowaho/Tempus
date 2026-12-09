import {
  ActivitySelectInput,
  useActivities,
} from "@/entities/Activity";
import { useCurrentSession, useSessionUpdate } from "@/entities/Session";

export function SessionActivitySelect({ className }: { className?: string }) {
  const { data } = useActivities(0);
  const session = useCurrentSession();
  const updateSession = useSessionUpdate();

  if (!session || session.endedAt !== null) return null;
  if (!data) return null;

  return (
    <ActivitySelectInput
      variant="inline"
      activities={data.items}
      value={session.activity?.id ?? ""}
      onValueChange={(activityId) => {
        updateSession.mutate({
          id: session.id,
          data: { activityId: activityId || null },
        });
      }}
      ariaLabel="Session activity"
      placeholder="Select Activity"
      triggerClassName={className}
    />
  );
}
