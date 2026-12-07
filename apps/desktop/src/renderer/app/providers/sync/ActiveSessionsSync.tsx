import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useActiveSessions, setSessions } from '@/entities/Session'

export function ActiveSessionsSync() {
  const dispatch = useDispatch()
  const { data } = useActiveSessions()

  useEffect(() => {
    if (Array.isArray(data)) dispatch(setSessions(data))
  }, [data])

  return null
}