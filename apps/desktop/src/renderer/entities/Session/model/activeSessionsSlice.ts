import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Session } from "../types";

/** Active sessions only. Completed-session history belongs to the API. */
export interface ActiveSessionsState {
  selectedSessionId: Session["id"] | null;
  sessions: Session[];
}

export type ActiveSessionChanges = Partial<
  Pick<Session, "activity" | "title" | "description" | "startedAt">
>;

const initialState: ActiveSessionsState = {
  selectedSessionId: null,
  sessions: [],
};

/** Keep the current selection, or fall back to the first session in array order. */
function findActiveSession({
  sessions,
  selectedSessionId,
}: ActiveSessionsState) {
  return (
    sessions.find((session) => session.id === selectedSessionId) ??
    sessions[0] ??
    null
  );
}

function ensureSelectedSession(state: ActiveSessionsState) {
  state.selectedSessionId = findActiveSession(state)?.id ?? null;
}

export const activeSessionsSlice = createSlice({
  name: "activeSessions",
  initialState,
  reducers: {
    /** Replace the active list with API data; retain a valid selection if possible. */
    setSessions: (state, { payload }: PayloadAction<Session[]>) => {
      state.sessions = payload.filter((session) => session.endedAt === null);
      ensureSelectedSession(state);
    },
    /** Null opens the new-session form; an unknown ID falls back to the first session. */
    selectSession: (
      state,
      { payload }: PayloadAction<Session["id"] | null>,
    ) => {
      state.selectedSessionId = payload;
      if (payload !== null) ensureSelectedSession(state);
    },
    updateActiveSession: (
      state,
      { payload }: PayloadAction<{ id: Session["id"]; changes: ActiveSessionChanges }>,
    ) => {
      const session = state.sessions.find((item) => item.id === payload.id);
      if (!session) return;
      Object.assign(session, payload.changes);
    },
    /** Remove the current session and select the next. Middleware must read it before next(action). */
    endSession: (state) => {
      const session = findActiveSession(state);
      if (!session) return;
      state.sessions = state.sessions.filter((item) => item.id !== session.id);
      ensureSelectedSession(state);
    },

    /** Add an unfinished session and make it current. */
    startSession: (state, { payload }: PayloadAction<Session>) => {
      if (payload.endedAt !== null) return;
      state.sessions.push(payload);
      state.selectedSessionId = payload.id;
    },

    /** Pause/resume the current session. All stored timestamps and durations use milliseconds. */
    toggleSession: {
      prepare: (now: number = Date.now()) => ({ payload: now }),
      reducer: (state, { payload }: PayloadAction<number>) => {
        ensureSelectedSession(state);
        const session = findActiveSession(state);
        if (!session) return;
        if (session.pausedAt !== null) {
          session.pausedDuration += Math.max(0, payload - session.pausedAt);
          session.pausedAt = null;
        } else {
          session.pausedAt = payload;
        }
      },
    },
  },
});

export const {
  setSessions,
  startSession,
  endSession,
  selectSession,
  updateActiveSession,
  toggleSession,
} = activeSessionsSlice.actions;
type SessionStoreState = { activeSessions: ActiveSessionsState };

export const selectActiveSessions = (state: SessionStoreState) =>
  state.activeSessions.sessions;
export const selectCurrentSession = (
  state: SessionStoreState,
): Session | null =>
  state.activeSessions.selectedSessionId === null
    ? null
    : findActiveSession(state.activeSessions);

export default activeSessionsSlice.reducer;
