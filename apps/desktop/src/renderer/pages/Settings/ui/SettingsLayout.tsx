import type { ReactNode } from "react";
import { ChapterTitle } from "./ChapterTitle";
import { SettingsChapterMenu, type SettingsChapter } from "./SettingsChapterMenu";

function Root({ children }: { children: ReactNode }) {
  return (
    <section className="mx-auto flex w-full max-w-260 items-start gap-10 self-start">
      {children}
    </section>
  );
}

function Content({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full min-w-0 max-w-200 flex-col gap-3 pb-[60vh]">
      {children}
    </div>
  );
}

function Menu({ chapters }: { chapters: readonly SettingsChapter[] }) {
  return <SettingsChapterMenu chapters={chapters} />;
}

function Chapter({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="pb-10">
      <ChapterTitle id={id} title={title} className="pb-4" />
      {children}
    </section>
  );
}

export const SettingsLayout = { Root, Content, Menu, Chapter };
