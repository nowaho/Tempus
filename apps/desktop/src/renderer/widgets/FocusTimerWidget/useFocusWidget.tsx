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
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!isRunning) return
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [isRunning, currentSession?.id])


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
    const timestamp = Date.now()
    dispatch(toggleSessionAction(timestamp))
    setNow(timestamp)
  }, [dispatch])

  const endSession = useCallback(() => {
    dispatch(endSessionAction())
  }, [dispatch])

  // Store durations in milliseconds; convert the total to seconds for formatTime.
  const PausedDuration = currentSession
    ? Math.floor(
      (currentSession.pausedDuration +
        (currentSession.pausedAt
          ? Math.max(0, now - currentSession.pausedAt.getTime())
          : 0)) / 1000
    )
    : 0

  return { toggleSession, endSession, isRunning, isPaused, seconds,PausedDuration, ActivityItem }
}
