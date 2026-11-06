import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "@ren/app/store";
import type { Session } from "@ren/entities/Session";

export interface FocusSessionState {
  selectedSessionId: Session["id"] | null;
  sessions: Session[];
}

const initialState: FocusSessionState = {
  selectedSessionId: null,
  sessions: [],
};

export const focusSessionSlice = createSlice({
  name: "Focus",
  initialState,
  reducers: {
    startSession: (state, action: PayloadAction<Session>) => {
      state.sessions.push(action.payload);
      state.selectedSessionId = action.payload.id;
    },
    endSession: (state) => {
      const session = state.sessions.find(
        (s) => s.id === state.selectedSessionId,
      );
      if (session) {
        session.endedAt = Date.now();
      }
      state.selectedSessionId = null;
    },
    toggleSession: {
      prepare: (now: number = Date.now()) => ({ payload: now }),
      reducer: (state, action: PayloadAction<number>) => {
        const session = state.sessions.find(
          (s) => s.id === state.selectedSessionId,
        );
        if (!session) return;

        if (session.pausedAt) {
          const pauseDuration = Math.max(0, action.payload - session.pausedAt);
          session.pausedDuration += pauseDuration;
          session.pausedAt = null;
        } else {
          session.pausedAt = action.payload;
        }
      },
    },
    setSessions: (state, action: PayloadAction<Session[]>) => {
      state.sessions = action.payload;
    },

    selectSession: (state, action: PayloadAction<Session["id"]>) => {
      state.selectedSessionId = action.payload;
    },
  },
});

export const {
  setSessions,
  selectSession,
  startSession,
  endSession,
  toggleSession,
} = focusSessionSlice.actions;

export const selectCurrentSession = (state: RootState): Session | null => {
  const { sessions, selectedSessionId } = state.focusSession;
  return sessions.find((s) => s.id === selectedSessionId) ?? null;
};

export default focusSessionSlice.reducer;
