import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Session } from "../types";

/**
 * UI-only state for focus sessions.
 * Session data itself belongs to the React Query cache in `../api`.
 */
export interface ActiveSessionsState {
  /** Null opens the new-session form; otherwise an active session id. */
  selectedSessionId: Session["id"] | null;
}

const initialState: ActiveSessionsState = {
  selectedSessionId: null,
};

export const activeSessionsSlice = createSlice({
  name: "activeSessions",
  initialState,
  reducers: {
    /** Null opens the new-session form; an id selects that active session. */
    selectSession: (
      state,
      { payload }: PayloadAction<Session["id"] | null>,
    ) => {
      state.selectedSessionId = payload;
    },
  },
});

export const { selectSession } = activeSessionsSlice.actions;

type SessionStoreState = { activeSessions: ActiveSessionsState };

export const selectSelectedSessionId = (state: SessionStoreState) =>
  state.activeSessions.selectedSessionId;

export default activeSessionsSlice.reducer;
