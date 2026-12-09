import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { loadPreferences } from "@/shared/model/preferences";
import type { Session } from "../types";

/**
 * UI-only state for focus sessions.
 * Session data itself belongs to the React Query cache in `../api`.
 */
export interface ActiveSessionsState {
  /**
   * Null opens the new-session form;
   * "first" selects the first active session;
   * otherwise an active session id.
   */
  selectedSessionId: Session["id"] | "first" | null;
}

const initialState: ActiveSessionsState = {
  selectedSessionId: loadPreferences().sessions.selectFirstActiveSession
    ? "first"
    : null,
};

export const activeSessionsSlice = createSlice({
  name: "activeSessions",
  initialState,
  reducers: {
    /**
     * Null opens the new-session form;
     * "first" selects the first active session;
     * an id selects that active session.
     */
    selectSession: (
      state,
      { payload }: PayloadAction<Session["id"] | "first" | null>,
    ) => {
      state.selectedSessionId = payload;
    },
    /** Selects the first active session. */
    selectFirstSession: (state) => {
      state.selectedSessionId = "first";
    },
  },
});

export const { selectSession, selectFirstSession } =
  activeSessionsSlice.actions;

type SessionStoreState = { activeSessions: ActiveSessionsState };

export const selectSelectedSessionId = (state: SessionStoreState) =>
  state.activeSessions.selectedSessionId;

export default activeSessionsSlice.reducer;
