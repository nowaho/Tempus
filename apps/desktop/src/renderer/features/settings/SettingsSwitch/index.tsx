import {
  mcpPreferenceText,
  sessionPreferenceText,
  type UiPreferences,
  usePreference,
} from "@/shared/model/preferences";
import { PreferenceRow, Switch } from "@/shared/ui";

type SwitchProps<K extends keyof UiPreferences = "sessions"> = {
  group?: K;
  option: keyof UiPreferences[K];
};

export function SettingsSwitch<K extends keyof UiPreferences = "sessions">({
  group = "sessions" as K,
  option,
}: SwitchProps<K>) {
  const [value, setValue] = usePreference(group, option);
  const textMap = group === "mcp" ? mcpPreferenceText : sessionPreferenceText;
  const text =
    (textMap as Record<string, { title: string; description: string }>)[
      option as string
    ] ?? { title: String(option), description: "" };

  if (typeof value !== "boolean") return null;

  return (
    <PreferenceRow title={text.title} description={text.description}>
      {(controlProps) => (
        <Switch
          {...controlProps}
          checked={Boolean(value)}
          onCheckedChange={(checked) => setValue(checked as any)}
        />
      )}
    </PreferenceRow>
  );
}
