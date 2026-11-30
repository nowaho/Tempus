import type { ReactNode } from "react";

/**
 * Visual and semantic variant of a toast notification.
 */
export type NotificationType = "success" | "error" | "warning" | "info";

/**
 * Lifecycle phase of a notification inside the renderer store.
 * - `active`: currently visible and counted toward the 5-notification limit.
 * - `exiting`: playing its 300ms exit transition before DOM removal.
 */
export type NotificationStatus = "active" | "exiting";

/**
 * Input options accepted by `showNotification()`.
 */
export interface NotificationOptions {
  /** Short heading displayed at the top of the toast. */
  title?: string;
  /** Detailed body text; long words wrap automatically. */
  message?: string;
  /** Visual style and default icon variant (defaults to `"info"`). */
  type?: NotificationType;
  /** Auto-dismiss delay in milliseconds. Defaults to `4000`; `0` disables auto-dismiss. */
  duration?: number;
  /** Custom icon node, or `false` / `null` to omit the icon slot completely. */
  icon?: ReactNode | false;
}

/**
 * Normalized notification record stored in `notificationStore` and rendered by `NotificationItem`.
 */
export interface NotificationItemData {
  /** Unique identifier generated when the notification is created. */
  id: string;
  title?: string;
  message?: string;
  type: NotificationType;
  /** Resolved auto-dismiss duration in ms (`0` means persistent until manually closed). */
  duration: number;
  icon?: ReactNode | false;
  status: NotificationStatus;
  /** Creation timestamp in milliseconds (`Date.now()`). */
  createdAt: number;
}
