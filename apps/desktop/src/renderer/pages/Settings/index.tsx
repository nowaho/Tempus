import { SessionDisplayPreferences } from "@/features/focus/sessionDisplayPreferences";

export function Component() {
  return (
    <section className="flex w-full min-w-0 max-w-lg flex-col gap-4">
      <h1 className="text-xl font-semibold">Settings</h1>
      <SessionDisplayPreferences />
    </section>
  );
}
