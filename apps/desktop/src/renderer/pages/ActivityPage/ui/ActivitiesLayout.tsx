interface ActivitiesLayoutProps {
  children: React.ReactNode;
}

export function ActivitiesLayout({ children }: ActivitiesLayoutProps) {
  return (
    <section
      className="flex w-full min-w-0 flex-col gap-6"
      aria-labelledby="activities-title"
    >
      <h1 id="activities-title" className="sr-only">
        Activities
      </h1>
      {children}
    </section>
  );
}

export function ActivitiesHeader({ children }: ActivitiesLayoutProps) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-center gap-3">
      {children}
    </header>
  );
}

export function ActivitiesContent({ children }: ActivitiesLayoutProps) {
  return (
    <div className="grid lg:grid-cols-3 w-full gap-6 gap-x-8 pb-6 sm:grid-cols-2">
      {children}
    </div>
  );
}
