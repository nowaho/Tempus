import { useEffect, useRef, useState } from "react";
import { cn } from "@/shared/lib/utils";

export interface SettingsChapter {
  id: string;
  title: string;
}

export function SettingsChapterMenu({
  chapters,
}: {
  chapters: readonly SettingsChapter[];
}) {
  const [activeId, setActiveId] = useState(chapters[0]?.id ?? "");
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const scroller =
      navRef.current?.closest("main") ?? document.documentElement;

    const update = () => {
      const threshold = 160;
      let current = chapters[0]?.id ?? "";

      for (const chapter of chapters) {
        const el = document.getElementById(chapter.id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = chapter.id;
        }
      }

      setActiveId(current);
    };

    update();
    scroller.addEventListener("scroll", update, { passive: true });
    return () => {
      scroller.removeEventListener("scroll", update);
    };
  }, [chapters]);

  return (
    <nav
      ref={navRef}
      aria-label="Settings sections"
      className="sticky top-5 hidden w-[125px] shrink-0 overflow-hidden md:block"
    >
      <ul className="flex flex-col gap-2.5">
        {chapters.map((chapter) => {
          const active = chapter.id === activeId;
          return (
            <li key={chapter.id}>
              <button
                type="button"
                aria-current={active ? "location" : undefined}
                onClick={() =>
                  document
                    .getElementById(chapter.id)
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                className="relative w-full rounded-lg px-3 py-1.5 text-left text-base"
              >
                {active && (
                  <span className="absolute inset-0 rounded-lg bg-background" />
                )}
                <span
                  className={cn(
                    "relative z-10 transition-colors",
                    active
                      ? "font-semibold text-foreground"
                      : "text-foreground-secondary hover:text-foreground",
                  )}
                >
                  {chapter.title}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
