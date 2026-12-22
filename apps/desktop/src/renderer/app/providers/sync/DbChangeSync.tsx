import { useEffect } from "react";
import {
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";
import { activityKeys } from "@/entities/Activity";
import { sessionKeys } from "@/entities/Session";

export interface DbChangeHandlers {
  onChangeSession: () => void;
  onChangeActivities: () => void;
  onChangePauses: () => void;
}

/**
 * Builds the cache reactions for main-process DB change events.
 * Exported separately so each event can be tested without Electron.
 */
export function createDbChangeHandlers(
  queryClient: QueryClient,
): DbChangeHandlers {
  const invalidateSessions = () => {
    void queryClient.invalidateQueries({ queryKey: sessionKeys.all });
  };
  const invalidateActivities = () => {
    void queryClient.invalidateQueries({ queryKey: activityKeys.all });
  };

  return {
    onChangeSession: () => {
      invalidateSessions();
      // Activity totals are derived from session durations.
      invalidateActivities();
    },
    onChangeActivities: () => {
      invalidateActivities();
      // Sessions embed activity data and may lose their activity on delete.
      invalidateSessions();
    },
    onChangePauses: () => {
      // Pauses are embedded in sessions and affect focus/session durations.
      invalidateSessions();
      invalidateActivities();
    },
  };
}

/**
 * Bridges main-process DB change events into the React Query cache.
 * Server data stays owned by the query cache; Redux is not involved.
 */
export function DbChangeSync() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const {
      onChangeSession,
      onChangeActivities,
      onChangePauses,
    } = createDbChangeHandlers(queryClient);

    const unsubscribeSessions =
      window.electron.db.sessions.onChange(onChangeSession);
    const unsubscribeActivities =
      window.electron.db.activities.onChange(onChangeActivities);
    const unsubscribePauses =
      window.electron.db.pauses?.onChange(onChangePauses);

    return () => {
      unsubscribeSessions();
      unsubscribeActivities();
      unsubscribePauses?.();
    };
  }, [queryClient]);

  return null;
}
