import { useDispatch, useSelector } from "react-redux";
import { mockActivities } from "@ren/entities/Activity";
import { changeActivity, selectCurrentSession } from "@ren/entities/Session";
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
      onValueChange={(id) => {
        if (!id) {
          dispatch(changeActivity(null));
          return;
        }
        const activity = mockActivities.find((option) => option.id === id);
        if (activity) dispatch(changeActivity(activity));
      }}
      ariaLabel="Session activity"
      placeholder="Select Activity"
      triggerClassName={className}
    />
  );
}
