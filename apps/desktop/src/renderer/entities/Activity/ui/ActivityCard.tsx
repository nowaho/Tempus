import type { Activity } from "../types";
import { formatMinutes } from "@/shared/lib/utils/formatMinutes";
import { getPercent } from "@/shared/lib/utils/percent";
import { Button, Icon, ProgressBar } from "@/shared/ui";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/shared/ui/shadcn/card";
import { Pencil, Trash2 } from "lucide-react";

interface ActivityCardProps {
  activity: Activity;
  onEdit?: (activity: Activity) => void;
  onDelete?: (activity: Activity) => void;
}

export function ActivityCard({
  activity,
  onEdit,
  onDelete,
}: ActivityCardProps) {
  const {
    icon,
    name,
    description,
    plannedMinutes,
    totalMinutes = 0,
    color,
  } = activity;
  const hasActions = Boolean(onEdit || onDelete);

  return (
    <Card className="group glass-effect relative flex h-[350px] w-full min-w-[300px] max-w-[500px] flex-col items-center justify-center gap-2 bg-[var(--card)]/30 p-10 transition-colors hover:border-[var(--foreground-secondary)]">
      {hasActions && (
        <div className="absolute right-4 top-4 flex gap-2 opacity-0 transition-opacity duration-200 focus-within:opacity-100 group-hover:opacity-100">
          {onEdit && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Edit ${name}`}
              title="Edit activity"
              className="rounded-lg text-[var(--foreground-secondary)] hover:bg-[var(--secondary)]/60 hover:text-white"
              onClick={() => onEdit(activity)}
            >
              <Pencil size={16} strokeWidth={2.5} />
            </Button>
          )}
          {onDelete && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Delete ${name}`}
              title="Delete activity"
              className="rounded-lg text-[var(--foreground-secondary)] hover:bg-destructive/15 hover:text-destructive"
              onClick={() => onDelete(activity)}
            >
              <Trash2 size={16} strokeWidth={2.5} />
            </Button>
          )}
        </div>
      )}

      <CardContent className="flex flex-col items-center justify-center gap-2 p-0">
        <div className="flex flex-row justify-center p-6 glass-effect rounded-full">
          <Icon name={icon} aspectRatio={1} height={60} />
        </div>
        <h3 className="text-base font-bold">{name}</h3>
        {description && (
          <p className="text-[16px] text-center font-normal text-[var(--foreground-secondary)]">
            {description}
          </p>
        )}
      </CardContent>

      {plannedMinutes ? (
        <CardFooter className="flex w-full flex-col gap-2 p-0">
          <p className="text-[16px] font-bold text-[var(--foreground-secondary)]">
            {formatMinutes(totalMinutes)} / {formatMinutes(plannedMinutes)}
          </p>
          <ProgressBar
            color={color}
            size="small"
            percent={getPercent(totalMinutes, plannedMinutes)}
          />
        </CardFooter>
      ) : null}
    </Card>
  );
}
