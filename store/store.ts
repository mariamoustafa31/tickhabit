
import { configureStore } from "@reduxjs/toolkit";  
import uiReducer from "./uiSlice"
import habitsReducer from "./habitSlice"; 
import BreakHabitReducer from "./breakHabitSlice"; 
export const store = configureStore({
  reducer: {
    ui: uiReducer,
    habits: habitsReducer,
    breakHabits: BreakHabitReducer, 
  },
});

export type RootState = ReturnType<typeof store.getState>; 
export type AppDispatch = typeof store.dispatch;
