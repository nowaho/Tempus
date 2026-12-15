import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { activityKeys } from "@/entities/Activity";
import { sessionKeys } from "@/entities/Session";

/**
 * Bridges main-process DB change events into the React Query cache.
 * Server data stays owned by the query cache; Redux is not involved.
 */
export function DbChangeSync() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const unsubscribeSessions = window.electron.db.sessions.onChange(() => {
      void queryClient.invalidateQueries({ queryKey: sessionKeys.all });
      // Activity totals are derived from session durations.
      void queryClient.invalidateQueries({ queryKey: activityKeys.all });
    });
    const unsubscribeActivities = window.electron.db.activities.onChange(() => {
      void queryClient.invalidateQueries({ queryKey: activityKeys.all });
      // Sessions embed activity data and may lose their activity on delete.
      void queryClient.invalidateQueries({ queryKey: sessionKeys.all });
    });

    return () => {
      unsubscribeSessions();
      unsubscribeActivities();
    };
  }, [queryClient]);

  return null;
}
