import { createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from "@ren/app/store";
import type { Activity } from "@ren/entities/Activity/types.ts";

export interface FocusSession {
  id: string
  activity: Activity | null
  description: string | undefined
  pausedDuration: number
  startedAt: number
  pausedAt: number | null
  endedAt: number | null
}

export interface FocusSessionState {
  selectedSessionId: string | null
  sessions: FocusSession[]
}

const initialState: FocusSessionState = {
  selectedSessionId: null,
  sessions: [],
}

export const focusSessionSlice = createSlice({
  name: "Focus",
  initialState,
  reducers: {
    startSession: (state, action: PayloadAction<FocusSession>) => {
      state.sessions.push(action.payload)
      state.selectedSessionId = action.payload.id
    },
    endSession: (state) => {
      const session = state.sessions.find(s => s.id === state.selectedSessionId)
      if (session) {
        session.endedAt = Date.now()
      }
      state.selectedSessionId = null
    },
    toggleSession: {
      prepare: (now: number = Date.now()) => ({ payload: now }),
      reducer: (state, action: PayloadAction<number>) => {
      const session = state.sessions.find(s => s.id === state.selectedSessionId)
      if (!session) return

      if (session.pausedAt) {
        const pauseDuration = Math.max(0, action.payload - session.pausedAt)
        session.pausedDuration += pauseDuration
        session.pausedAt = null
      } else {
        session.pausedAt = action.payload
      }
      },
    },
    setSessions: (state, action: PayloadAction<FocusSession[]>) => {
      state.sessions = action.payload;
    },

    selectSession: (state, action: PayloadAction<string>) => {
      state.selectedSessionId = action.payload;
    },
  }
})

export const { setSessions, selectSession, startSession, endSession, toggleSession } = focusSessionSlice.actions

export const selectCurrentSession = (state: RootState): FocusSession | null => {
  const { sessions, selectedSessionId } = state.focusSession
  return sessions.find((s: FocusSession) => s.id === selectedSessionId) ?? null
}


export default focusSessionSlice.reducer
