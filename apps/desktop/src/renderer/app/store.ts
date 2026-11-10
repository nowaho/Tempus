import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { activeSessionsReducer } from "@ren/entities/Session";

export const rootReducer = combineReducers({
  activeSessions: activeSessionsReducer,
});
export const store = configureStore({ reducer: rootReducer });

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
