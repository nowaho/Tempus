import {
  selectCurrentSession,
  toggleSession as toggleSessionAction,
  endSession as endSessionAction,
} from "@ren/features/focusTimer";
import { useAppDispatch, useAppSelector } from "@ren/app/hooks.ts";
import { useCallback, useEffect, useState } from "react";
import type { Activity } from "@ren/entities/Activity/types.ts";

const ActivityItem: Activity = { id: '0', name: 'Programming', icon: 'Lightning' , createdAt: '', updatedAt: '' }

export function useFocusWidget() {
  const dispatch = useAppDispatch()
  const currentSession = useAppSelector(selectCurrentSession)
  const isRunning = !!currentSession && !currentSession.endedAt
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    if (!isRunning) return
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [isRunning])


  const seconds = currentSession
    ? Math.max(
      0,
      Math.floor(
        ((currentSession.pausedAt?.getTime() ?? now) -
          currentSession.startedAt.getTime() -
          currentSession.pausedDuration) / 1000
      )
    )
    : 0

  const isPaused = !!currentSession?.pausedAt

  const toggleSession = useCallback(() => {
    dispatch(toggleSessionAction())
  }, [dispatch])

  const endSession = useCallback(() => {
    dispatch(endSessionAction())
  }, [dispatch])

  return { toggleSession, endSession, isRunning, isPaused, seconds, ActivityItem }
}