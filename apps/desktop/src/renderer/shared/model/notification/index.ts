/**
 * Public API of the global notification model (`@/shared/model/notification`).
 */
export {
  showNotification,
  removeNotification,
  clearNotifications,
  useNotifications,
  getNotifications,
} from "./notificationStore";
export type {
  NotificationType,
  NotificationOptions,
  NotificationItemData,
  NotificationStatus,
} from "./notificationTypes";
