import type { ReactNode } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  CircleAlert,
  Info,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/shared/lib/utils";
import type {
  NotificationItemData,
  NotificationType,
} from "@/shared/model/notification";

export interface NotificationViewportProps {
  /** Notification slots rendered inside the fixed bottom-center stack. */
  children: ReactNode;
}

export interface NotificationSlotProps {
  /** Whether this slot is currently animating out before DOM removal. */
  isExiting: boolean;
  /** Whether this slot holds the bottom-most active notification. */
  isLastActive: boolean;
  /** Notification card rendered inside the animated slot. */
  children: ReactNode;
}

export interface NotificationItemProps {
  /** Notification record to display. */
  notification: NotificationItemData;
  /** Callback invoked when the user clicks the close button. */
  onClose: (id: string) => void;
}

/** Visual theme tokens and default icon per notification type. */
const TYPE_STYLES: Record<
  NotificationType,
  {
    container: string;
    iconWrapper: string;
    Icon: LucideIcon;
  }
> = {
  success: {
    container: "border-border",
    iconWrapper: "bg-secondary/40 text-foreground-secondary",
    Icon: CheckCircle2,
  },
  error: {
    container: "border-danger/35",
    iconWrapper: "bg-danger/15 text-danger-strong",
    Icon: CircleAlert,
  },
  warning: {
    container: "border-border",
    iconWrapper: "bg-secondary/40 text-foreground-secondary",
    Icon: AlertTriangle,
  },
  info: {
    container: "border-border",
    iconWrapper: "bg-secondary/40 text-foreground-secondary",
    Icon: Info,
  },
};

/**
 * Pure fixed viewport anchored at the horizontal center and 30px from the bottom edge.
 * Lets pointer events pass through empty areas (`pointer-events-none`).
 */
export function NotificationViewport({ children }: NotificationViewportProps) {
  return (
    <div
      aria-label="Уведомления"
      className="pointer-events-none fixed bottom-[30px] left-1/2 z-[100] flex w-[calc(100vw-24px)] max-w-[380px] min-[384px]:w-[360px] -translate-x-1/2 flex-col items-stretch"
    >
      {children}
    </div>
  );
}

/**
 * Pure animated row wrapper using CSS Grid (`0fr` <-> `1fr`) and Tailwind v4 `starting:`
 * to animate entry from below, upward stack shifts, space collapse on removal, and exit.
 */
export function NotificationSlot({
  isExiting,
  isLastActive,
  children,
}: NotificationSlotProps) {
  return (
    <div
      className={cn(
        "grid w-full transition-[grid-template-rows,opacity,transform,margin] duration-300 ease-out motion-reduce:transition-none",
        isExiting
          ? "pointer-events-none mb-0 grid-rows-[0fr] translate-y-2 scale-95 opacity-0"
          : cn(
              "grid-rows-[1fr] translate-y-0 scale-100 opacity-100 starting:grid-rows-[0fr] starting:translate-y-4 starting:opacity-0",
              isLastActive ? "mb-0" : "mb-2.5",
            ),
      )}
    >
      {/* `-mx-4 px-4` keeps horizontal box shadows unclipped while `overflow-hidden` collapses height. */}
      <div className="-mx-4 min-h-0 overflow-hidden px-4">{children}</div>
    </div>
  );
}

/**
 * Pure toast notification card with optional icon, title, wrapped text, and close button.
 */
export function NotificationItem({
  notification,
  onClose,
}: NotificationItemProps) {
  const { id, title, message, type, icon, status } = notification;
  const typeStyle = TYPE_STYLES[type];
  const DefaultIcon = typeStyle.Icon;
  // Render the icon slot unless the caller explicitly suppressed it with `false` or `null`.
  const showIcon = icon !== false && icon !== null;

  return (
    <div
      role={type === "error" || type === "warning" ? "alert" : "status"}
      aria-live={type === "error" ? "assertive" : "polite"}
      className={cn(
        "flex w-full items-start gap-3 rounded-2xl border bg-surface-elevated/95 px-4 py-3.5 text-foreground shadow-[var(--shadow-toast)] backdrop-blur-xl",
        // Disable pointer events during exit so fading toasts never intercept clicks behind them.
        status === "exiting" ? "pointer-events-none" : "pointer-events-auto",
        typeStyle.container,
      )}
    >
      {showIcon && (
        <div
          className={cn(
            "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl",
            typeStyle.iconWrapper,
          )}
          aria-hidden="true"
        >
          {icon !== undefined ? icon : <DefaultIcon className="size-4" />}
        </div>
      )}

      {/* `min-w-0` + `overflow-wrap: anywhere` ensure arbitrarily long text wraps inside the card. */}
      <div className="min-w-0 flex-1 space-y-0.5">
        {title && (
          <p className="text-sm font-semibold leading-5 text-foreground [overflow-wrap:anywhere]">
            {title}
          </p>
        )}
        {message && (
          <p className="text-xs leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
            {message}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => onClose(id)}
        aria-label="Закрыть уведомление"
        className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}
