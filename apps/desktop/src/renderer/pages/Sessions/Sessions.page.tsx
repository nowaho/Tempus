import { RecentSession } from "@ren/widgets/RecentSession";
import { FullFocusTimer } from "@ren/pages/Sessions/ui/FullFocusTimer/FullFocusTimer.tsx";

function SessionsPage() {
  return (
    <div
      className="flex w-full min-w-0 flex-col gap-6"
      aria-labelledby="sessions-title"
    >
      <FullFocusTimer />
      <RecentSession version="long" />
    </div>
  );
}

export const Component = SessionsPage;
