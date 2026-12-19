import { ChapterTitle } from "@/pages/Settings/ui";
import { SessionsPreference } from "@/widgets/SessionsPreference";
import { FastStartPreference } from "@/widgets/FastStartPreference";

export function Component() {
  return (
    <section className="mx-auto flex w-full max-w-200 flex-col gap-3">
        <section aria-labelledby="sessions" className="pb-10">
          <ChapterTitle id="sessions" title="Sessions" className="pb-4" />
          <SessionsPreference />
        </section>
        <section aria-labelledby="fast-start" className="pb-10">
          <ChapterTitle id="fast-start" title="Fast start" className="pb-4" />
          <FastStartPreference />
        </section>
    </section>
  );
}
