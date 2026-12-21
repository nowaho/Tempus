import { CreateActivityDialog } from "@/features/ActivityForm";
import { Button, Icon } from "@/shared/ui";

interface ActivityPlusProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  iconClassName?: string;
}

export function ActivityPlus({
  open,
  setOpen,
  iconClassName,
}: ActivityPlusProps) {
  return (
    <>
      <Button
        variant="outline"
        size="none"
        className="size-[46px] rounded-2xl border-border bg-surface text-base font-normal text-foreground shadow-[var(--shadow-sticky)] hover:bg-[var(--secondary)]"
        aria-label="New activity"
        title="New activity"
        onClick={() => setOpen(true)}
      >
        <Icon name="PlusIcon" className={iconClassName} />
      </Button>
      <CreateActivityDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
