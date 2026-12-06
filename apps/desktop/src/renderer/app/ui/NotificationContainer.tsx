import {
  removeNotification,
  useNotifications,
} from "@/shared/model/notification";
import {
  NotificationItem,
  NotificationSlot,
  NotificationViewport,
} from "@/shared/ui";

/**
 * Application-level toast container that connects the global notification store
 * (`useNotifications`, `removeNotification`) to the pure UI parts from `@/shared/ui`.
 */
export function NotificationContainer() {
  const notifications = useNotifications();
  // Omit bottom margin on the bottom-most active item so it stays anchored at bottom-[30px].
  const lastActiveIndex = notifications.findLastIndex(
    (item) => item.status === "active",
  );

  return (
    <NotificationViewport>
      {notifications.map((notification, index) => (
        <NotificationSlot
          key={notification.id}
          isExiting={notification.status === "exiting"}
          isLastActive={index === lastActiveIndex}
        >
          <NotificationItem
            notification={notification}
            onClose={removeNotification}
          />
        </NotificationSlot>
      ))}
    </NotificationViewport>
  );
}
