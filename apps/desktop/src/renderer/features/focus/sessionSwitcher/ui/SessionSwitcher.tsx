import { Layers } from "lucide-react";
import { useDispatch } from "react-redux";
import {
  selectSession,
  useActiveSessions,
  useCurrentSession,
} from "@/entities/Session";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/shared/ui";
import { Icon } from "@/shared/ui/self";

const NEW_SESSION = "__new_session__";

interface SessionSwitcherProps {
  className?: string;
  onAddSession?: () => void;
}

export function SessionSwitcher({
  className,
  onAddSession,
}: SessionSwitcherProps) {
  const dispatch = useDispatch();
  const { data: sessions = [] } = useActiveSessions();
  const selectedSession = useCurrentSession();

  return (
    <div className={className}>
      <Select
        value={selectedSession?.id ?? ""}
        onValueChange={(id) => {
          if (id === NEW_SESSION) {
            // TODO(preference): consider starting a new session immediately and
            // navigating to Sessions. For now the selection is only cleared so
            // the user decides when to press Start.
            dispatch(selectSession(null));
            onAddSession?.();
            return;
          }
          dispatch(selectSession(id));
        }}
      >
        <SelectTrigger
          aria-label="Select or add session"
          title="Select or add session"
          className="w-12 justify-center rounded-xl bg-[var(--custom-gray-800)] p-0 text-foreground transition-colors hover:bg-accent hover:text-accent-foreground data-[size=default]:h-12 data-[state=open]:border-ring dark:bg-[var(--custom-gray-800)] dark:hover:bg-accent [&>svg:last-child]:hidden"
        >
          <Layers className="size-6 text-inherit" aria-hidden="true" />
        </SelectTrigger>
        <SelectContent
          position="popper"
          align="center"
          className="min-w-[var(--radix-select-trigger-width)] max-w-[min(320px,calc(100vw-40px))]"
        >
          <SelectItem value={NEW_SESSION}>
            <Icon name="PlusIcon" />
            Add new session
          </SelectItem>
          {sessions.map((session) => (
            <SelectItem
              key={session.id}
              value={session.id}
              className="data-[state=checked]:bg-accent/60"
            >
              <span className="flex min-w-0 flex-col items-start">
                <span className="max-w-[240px] truncate font-semibold">
                  {session.title}
                </span>
                <span className="max-w-[240px] truncate text-xs text-[var(--custom-gray-400)]">
                  {session.activity?.name ?? "No activity"}
                </span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
