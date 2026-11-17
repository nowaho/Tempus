import { useDispatch, useSelector } from "react-redux";
import { mockActivities } from "@ren/entities/Activity";
import { selectCurrentSession, updateActiveSession } from "@ren/entities/Session";
import { ActivitySelectInput } from "@ren/features/ActivitySelectInput";

export function SessionActivitySelect({ className }: { className?: string }) {
  const dispatch = useDispatch();
  const session = useSelector(selectCurrentSession);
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
        dispatch(updateActiveSession({ id: session.id, changes: { activity } }));
      }}
      ariaLabel="Session activity"
      placeholder="Select Activity"
      triggerClassName={className}
    />
  );
}
