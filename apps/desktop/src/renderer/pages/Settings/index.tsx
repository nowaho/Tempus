import { SettingsPreferences } from "./widgets/SettingsPreferences";

export function Component() {
  return (
    <section className="mx-auto flex w-full max-w-200 flex-col gap-3">
      <h1 className="text-xl font-semibold">Settings</h1>
      <SettingsPreferences />
    </section>
  );
}
