import { combineReducers, configureStore } from '@reduxjs/toolkit'
import { focusSessionSlice } from '@ren/features/focusSession/FocusSlice'

export const rootReducer = combineReducers({
  focusSession: focusSessionSlice
})

export const store = configureStore({
  reducer: rootReducer
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store