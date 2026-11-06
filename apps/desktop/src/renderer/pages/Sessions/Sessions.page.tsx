import { RecentSession } from "@ren/widgets/RecentSession";

function SessionsPage() {
  return (
    <section
      className="flex w-full min-w-0 flex-col gap-6"
      aria-labelledby="sessions-title"
    >
      <h1 id="sessions-title" className="boardsTitle">
        Sessions
      </h1>
      <RecentSession version="long" />
    </section>
  );
}

export const Component = SessionsPage;
