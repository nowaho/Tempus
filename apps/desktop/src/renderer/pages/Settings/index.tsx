import { SettingsLayout } from "@/pages/Settings/ui";
import { settingsChapters } from "@/pages/Settings/model/chapters";
import { motion } from "framer-motion";

const chapters = settingsChapters.map(({ id, title }) => ({ id, title }));

export function Component() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full flex flex-col min-w-0"
    >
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
    </motion.div>
  );
}
