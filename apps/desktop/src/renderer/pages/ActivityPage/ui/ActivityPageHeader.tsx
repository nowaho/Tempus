
interface ActivityPageHeaderProps {
  title: string;
  subtitle: string;
  action: React.ReactNode;
}

export function ActivityPageHeader({ title, subtitle, action }: ActivityPageHeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 p-2">
      <div className="space-y-1">
        <h1 id="activities-title" className="text-2xl font-bold">{title}</h1>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>
      <div>
        {action}
      </div>
    </header>
  );
}
