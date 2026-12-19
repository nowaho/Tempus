import { useState } from "react";
import { useSessionOptions } from "../model/useSessionOptions";
import { DropdownMenu } from "radix-ui";
import { Ellipsis, Copy, Pencil, Trash } from "lucide-react";
import { Button } from "@/shared/ui";
import type { Session } from "@/entities/Session";
import { SessionEditDialog } from "./SessionEditDialog";

export function SessionOptions({
  session,
  summary,
}: {
  session: Session;
  summary: string;
}) {
  const { status,deleteMut, copyDetails, copyId } = useSessionOptions(
    session,
    summary,
  );
  const [editOpen, setEditOpen] = useState(false);
  const itemClass =
    "flex cursor-pointer items-center gap-2 rounded px-3 py-2 text-sm outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground";


  return (
    <>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Options for ${session.activity?.name ?? "session"}`}
            className="absolute right-1 top-1/2 size-7 -translate-y-1/2 rounded-md opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 data-[state=open]:opacity-100 [@media(hover:none)]:opacity-100"
          >
            <Ellipsis size={18} aria-hidden="true" />
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            align="end"
            sideOffset={4}
            collisionPadding={8}
            className="z-50 min-w-44 rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-lg"
          >
            <DropdownMenu.Item className={itemClass} onSelect={copyDetails}>
              <Copy size={14} aria-hidden="true" /> Copy session details
            </DropdownMenu.Item>
            <DropdownMenu.Item className={itemClass} onSelect={copyId}>
              <Copy size={14} aria-hidden="true" /> Copy session ID
            </DropdownMenu.Item>
            <DropdownMenu.Item
              className={itemClass}
              onSelect={() => setEditOpen(true)}
            >
              <Pencil size={14} aria-hidden="true" /> Edit session
            </DropdownMenu.Item>
            <DropdownMenu.Item className={itemClass + " text-destructive"} onSelect={deleteMut}>
              <Trash size={14} aria-hidden="true"/> Delete Session
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
      <SessionEditDialog
        session={session}
        open={editOpen}
        onOpenChange={setEditOpen}
      />
      <span role="status" className="sr-only">
        {status}
      </span>
    </>
  );
}
