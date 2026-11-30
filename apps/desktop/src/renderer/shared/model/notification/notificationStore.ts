import { useSyncExternalStore } from "react";
import type {
  NotificationItemData,
  NotificationOptions,
} from "./notificationTypes";

/** Default auto-dismiss delay when `duration` is not specified. */
const DEFAULT_DURATION_MS = 4000;
/** Maximum number of active notifications allowed simultaneously. */
const MAX_ACTIVE_NOTIFICATIONS = 5;
/** Must match the Tailwind `duration-300` exit transition in `NotificationContainer`. */
const EXIT_ANIMATION_MS = 300;

/**
 * Immutable snapshot list consumed by React via `useSyncExternalStore`.
 * Items stay in chronological order (oldest at index 0, newest at the end)
 * so new toasts appear at the bottom of the stack and push older ones upward.
 */
let notifications: NotificationItemData[] = [];
let idSequence = 0;

const listeners = new Set<() => void>();
/** Pending auto-dismiss timers keyed by notification ID. */
const autoCloseTimers = new Map<string, ReturnType<typeof setTimeout>>();
/** Pending post-animation DOM cleanup timers keyed by notification ID. */
const exitTimers = new Map<string, ReturnType<typeof setTimeout>>();

/** Notify all React subscribers after replacing the `notifications` reference. */
function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): readonly NotificationItemData[] {
  return notifications;
}

/** Generate a unique ID using Web Crypto with a monotonic fallback. */
function createNotificationId(): string {
  idSequence += 1;
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  return `notification-${Date.now()}-${idSequence}`;
}

/** Cancel and forget an active auto-dismiss timer if one exists. */
function clearAutoCloseTimer(id: string) {
  const timer = autoCloseTimers.get(id);
  if (timer !== undefined) {
    clearTimeout(timer);
    autoCloseTimers.delete(id);
  }
}

/** Cancel and forget an exit-cleanup timer if one exists. */
function clearExitTimer(id: string) {
  const timer = exitTimers.get(id);
  if (timer !== undefined) {
    clearTimeout(timer);
    exitTimers.delete(id);
  }
}

/** Permanently remove a notification from the store once its exit transition finishes. */
function finalizeRemoval(id: string) {
  clearExitTimer(id);
  const next = notifications.filter((item) => item.id !== id);
  if (next.length === notifications.length) return;
  notifications = next;
  emitChange();
}

/**
 * Cancel auto-dismiss and schedule DOM removal after the exit animation completes.
 * Guarded against duplicate scheduling when called repeatedly for the same ID.
 */
function scheduleExit(id: string) {
  clearAutoCloseTimer(id);

  if (exitTimers.has(id)) return;

  const timer = setTimeout(() => {
    finalizeRemoval(id);
  }, EXIT_ANIMATION_MS);

  exitTimers.set(id, timer);
}

/** Fall back to `DEFAULT_DURATION_MS` for omitted, non-finite, or negative durations. */
function normalizeDuration(duration: number | undefined): number {
  if (duration === undefined || !Number.isFinite(duration) || duration < 0) {
    return DEFAULT_DURATION_MS;
  }
  return duration;
}

/**
 * Displays an in-app toast notification in the Renderer Process and returns its ID.
 * If more than 5 active notifications are present, the oldest active ones are evicted.
 *
 * @example
 * ```ts
 * const id = showNotification({
 *   title: "Успешно!",
 *   message: "Настройки сохранены.",
 *   type: "success",
 *   duration: 4000,
 * });
 * ```
 */
export function showNotification(options: NotificationOptions): string {
  const id = createNotificationId();
  const duration = normalizeDuration(options.duration);

  const nextItem: NotificationItemData = {
    id,
    title: options.title,
    message: options.message,
    type: options.type ?? "info",
    duration,
    icon: options.icon,
    status: "active",
    createdAt: Date.now(),
  };

  // Count only active items so exiting toasts don't reduce the available 5-slot budget.
  let activeCount = 0;
  for (const item of notifications) {
    if (item.status === "active") {
      activeCount += 1;
    }
  }

  // Reserve one slot for `nextItem` by transitioning the oldest active overflow items to `exiting`.
  let overflowToEvict = Math.max(
    0,
    activeCount - (MAX_ACTIVE_NOTIFICATIONS - 1),
  );

  const updated = notifications.map((item) => {
    if (overflowToEvict > 0 && item.status === "active") {
      overflowToEvict -= 1;
      scheduleExit(item.id);
      return { ...item, status: "exiting" as const };
    }
    return item;
  });

  notifications = [...updated, nextItem];

  // `duration === 0` keeps the notification visible until manually dismissed or evicted.
  if (duration > 0) {
    const timer = setTimeout(() => {
      autoCloseTimers.delete(id);
      removeNotification(id);
    }, duration);
    autoCloseTimers.set(id, timer);
  }

  emitChange();
  return id;
}

/**
 * Starts the exit transition for a notification by ID and cleans up its timers.
 * Safe to call if the notification was already dismissed or does not exist.
 */
export function removeNotification(id: string): void {
  const target = notifications.find((item) => item.id === id);
  if (!target || target.status === "exiting") {
    clearAutoCloseTimer(id);
    return;
  }

  scheduleExit(id);
  notifications = notifications.map((item) =>
    item.id === id ? { ...item, status: "exiting" } : item,
  );
  emitChange();
}

/**
 * Dismisses all active notifications and clears every pending auto-close timer.
 */
export function clearNotifications(): void {
  let hasActive = false;

  const updated = notifications.map((item) => {
    if (item.status === "active") {
      hasActive = true;
      scheduleExit(item.id);
      return { ...item, status: "exiting" as const };
    }
    return item;
  });

  // Clear all remaining timers at once to guarantee no leaked timeouts remain.
  autoCloseTimers.forEach((timer) => clearTimeout(timer));
  autoCloseTimers.clear();

  if (!hasActive) return;

  notifications = updated;
  emitChange();
}

/**
 * Returns currently active (non-exiting) notifications in chronological order.
 */
export function getNotifications(): readonly NotificationItemData[] {
  return notifications.filter((item) => item.status === "active");
}

/**
 * Subscribes a React component to the global renderer notification list
 * (including items currently playing their exit animation).
 */
export function useNotifications(): readonly NotificationItemData[] {
  return useSyncExternalStore(subscribe, getSnapshot);
}
