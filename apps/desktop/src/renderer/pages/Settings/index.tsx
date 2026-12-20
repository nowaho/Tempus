import { SettingsLayout } from "@/pages/Settings/ui";
import { settingsChapters } from "@/pages/Settings/model/chapters";

const chapters = settingsChapters.map(({ id, title }) => ({ id, title }));

export function Component() {
  return (
    <SettingsLayout.Root>
      <SettingsLayout.Menu chapters={chapters} />
      <SettingsLayout.Content>
        {settingsChapters.map(({ id, title, Widget }) => (
          <SettingsLayout.Chapter key={id} id={id} title={title}>
            <Widget />
          </SettingsLayout.Chapter>
        ))}
      </SettingsLayout.Content>
    </SettingsLayout.Root>
  );
}
