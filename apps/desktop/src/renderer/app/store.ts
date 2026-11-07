import { combineReducers, configureStore } from "@reduxjs/toolkit";
import activeSessions from "@ren/features/focusSession/activeSessionsSlice";

export const rootReducer = combineReducers({ activeSessions });
export const store = configureStore({ reducer: rootReducer });

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
