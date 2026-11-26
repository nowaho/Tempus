import { SidebarFullscreenPreference } from "@/features/sidebarPreferences";

export function Component() {
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-xl font-semibold">Settings</h1>
      <form>
        <SidebarFullscreenPreference />
      </form>
    </section>
  );
}
