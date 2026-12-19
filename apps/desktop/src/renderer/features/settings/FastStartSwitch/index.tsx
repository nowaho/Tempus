import {
  fastStartPreferenceText,
  type UiPreferences,
  usePreference,
} from "@/shared/model/preferences";
import { PreferenceRow, Switch } from "@/shared/ui";

type SwitchProps = {
  option: keyof UiPreferences["fastStart"];
};

export function FastStartSwitch({ option }: SwitchProps) {
  const [value, setValue] = usePreference("fastStart", option);
  const { title, description } = fastStartPreferenceText[option];

  if (typeof value !== "boolean") return null;

  return (
    <PreferenceRow title={title} description={description}>
      {(controlProps) => (
        <Switch
          {...controlProps}
          checked={value}
          onCheckedChange={(checked) => setValue(checked)}
        />
      )}
    </PreferenceRow>
  );
}
