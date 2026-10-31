import { createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from "@ren/app/store"

export interface FocusSession {
  id: string
  activity: string
  startTime: Date
  endTime: Date | null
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
    setSessions: (state, action: PayloadAction<FocusSession[]>) => {
      state.sessions = action.payload;
    },

    selectSession: (state, action: PayloadAction<string>) => {
      state.selectedSessionId = action.payload;
    },
  }
})

export const { setSessions, selectSession } = focusSessionSlice.actions

export const selectCurrentSession = (state: RootState): FocusSession | null => {
  const { sessions, selectedSessionId } = state.focus;

  return (
    sessions.find((s: FocusSession) => s.id === selectedSessionId) ??
    sessions[0] ??
    null
  )
};


export default focusSessionSlice.reducer
