import type { ReactNode } from "react";
import { usePreference, type UiPreferences } from "@/shared/model/preferences";
import { Input } from "@/shared/ui/shadcn/input";
import { Switch } from "@/shared/ui/shadcn/switch";
import { PreferenceRow } from "../PreferenceRow";

type PreferenceGroup = keyof UiPreferences;
type PreferenceKey<Group extends PreferenceGroup> = keyof UiPreferences[Group];
type PreferenceValue<Group extends PreferenceGroup, Key extends PreferenceKey<Group>> =
  UiPreferences[Group][Key];

interface PreferenceItemProps<
  Group extends PreferenceGroup,
  Key extends PreferenceKey<Group>,
> {
  group: Group;
  preference: Key;
  title: string;
  description: string;
  min?: number;
  max?: number;
  /** Renders a domain-specific control for values other than boolean and number. */
  render?: (props: {
    value: PreferenceValue<Group, Key>;
    setValue: (value: PreferenceValue<Group, Key>) => void;
  }) => ReactNode;
}

/**
 * Binds one persisted preference to the appropriate standard settings control.
 * Boolean preferences use a switch, numeric preferences use a number input,
 * and callers can supply `render` for any domain-specific value.
 */
export function PreferenceItem<Group extends PreferenceGroup, Key extends PreferenceKey<Group>>({
  group,
  preference,
  title,
  description,
  min,
  max,
  render,
}: PreferenceItemProps<Group, Key>) {
  const [value, setValue] = usePreference(group, preference);

  if (typeof value === "boolean") {
    return (
      <PreferenceRow title={title} description={description}>
        {(controlProps) => (
          <Switch
            {...controlProps}
            checked={value}
            onCheckedChange={(checked) => setValue(checked as PreferenceValue<Group, Key>)}
          />
        )}
      </PreferenceRow>
    );
  }

  if (typeof value === "number") {
    return (
      <PreferenceRow title={title} description={description}>
        {(controlProps) => (
          <Input
            {...controlProps}
            type="number"
            value={value}
            min={min}
            max={max}
            step={1}
            onChange={(event) => {
              const nextValue = event.currentTarget.valueAsNumber;
              if (!Number.isFinite(nextValue)) return;

              const boundedValue = Math.min(max ?? Infinity, Math.max(min ?? -Infinity, nextValue));
              setValue(boundedValue as PreferenceValue<Group, Key>);
            }}
            className="w-28"
          />
        )}
      </PreferenceRow>
    );
  }

  return render?.({ value, setValue }) ?? null;
}
