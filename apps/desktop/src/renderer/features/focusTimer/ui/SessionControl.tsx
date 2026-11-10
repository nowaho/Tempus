import { useFocusTimerContext } from "@ren/features/focusTimer/model/FocusTimerContext.ts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@ren/shared/ui/shadcn/select";
import { Icon } from "@ren/shared/ui/self";

export function SessionControl({ className }: {className?: string}) {
  const {
    isRunning,
    sessions,
    selectedSessionId,
    onSessionSelect,
    onNewSession,
  } = useFocusTimerContext();
  const selectedSession = sessions.find(
    (session) => session.id === selectedSessionId,
  );
  if (sessions.length == 0) return null;
  const showName = sessions.length > 1;

  return (
    <div className={className}>
      <Select
        value={selectedSessionId ?? ""}
        onValueChange={(id) =>
          id === "__new_session__" ? onNewSession() : onSessionSelect(id)
        }
      >
        <SelectTrigger
          aria-label="Select or add session"
          className={`max-w-[240px] gap-3 rounded-2xl bg-[var(--custom-gray-800)] px-[26px] text-[16px] font-bold ${!isRunning ? "" : "justify-center [&>svg]:hidden"}`}
        >
          {isRunning && !showName ? (
            <Icon name="PlusIcon" />
          ) : (
            <span className="truncate">
              {selectedSession?.activity?.name ?? "Select session"}
            </span>
          )}
        </SelectTrigger>
        <SelectContent
          position="popper"
          align={isRunning ? "end" : "start"}
          className="min-w-[var(--radix-select-trigger-width)] max-w-[min(320px,calc(100vw-40px))]"
        >
          <SelectItem value="__new_session__">
            <Icon name="PlusIcon" />
            Add new session
          </SelectItem>
          {sessions.map((session, index) => (
            <SelectItem key={session.id} value={session.id}>
              <span className="flex min-w-0 flex-col items-start">
                <span className="max-w-[240px] truncate font-semibold">
                  {session.activity?.name ?? `Session ${index + 1}`}
                </span>
                <span className="max-w-[240px] truncate text-xs text-[var(--custom-gray-400)]">
                  {session.description || `Session ${index + 1}`}
                </span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}