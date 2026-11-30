import { type UiPreferences, usePreference } from "@/shared/model/preferences";
import { sessionPreferenceText } from "@/features/settings/SessionsPreference/model/sessionPreferenceText.ts";
import { PreferenceRow, Switch } from "@/shared/ui";

type SwitchProps = {
  option: keyof UiPreferences["sessions"]
}

export function SettingsSwitch({option}: SwitchProps) {
  const [value, setValue] = usePreference("sessions", option)
  const {title, description} = sessionPreferenceText[option]

  if (typeof value !== "boolean") return null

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
  )
}
