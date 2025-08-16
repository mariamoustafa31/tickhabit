import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { BreakHabit } from "../components/AllHabits/types/breakHabit";

interface BreakHabitState {
  breakHabits: BreakHabit[];
}

const initialState: BreakHabitState = {
  breakHabits: [],
};

const breakHabitSlice = createSlice({
  name: "breakHabits",
  initialState,
  reducers: {
     setBreakHabits: (state, action: PayloadAction< BreakHabit[]>) => {
      state.breakHabits = action.payload;
    },
    addBreakHabit: (state, action: PayloadAction<BreakHabit>) => {
      state.breakHabits.push(action.payload);
      localStorage.setItem("breakHabits", JSON.stringify(state.breakHabits));
    },
    deleteBreakHabit: (state, action: PayloadAction<string>) => {
      state.breakHabits = state.breakHabits.filter(
        (habit) => habit.id !== action.payload
      );
      localStorage.setItem("breakHabits", JSON.stringify(state.breakHabits));
    },
    updateBreakHabit: (state, action: PayloadAction<BreakHabit>) => {
      const updatedBreakHabit = action.payload;
      state.breakHabits = state.breakHabits.map((breakHabit) =>
        breakHabit.id === updatedBreakHabit.id ? updatedBreakHabit : breakHabit
      );
      localStorage.setItem("breakHabits", JSON.stringify(state.breakHabits));
    },
    markBreakHabitCompleted: (state, action: PayloadAction<string>) => {
      state.breakHabits = state.breakHabits.map((breakHabit) => {
        if (breakHabit.id === action.payload) {
          return {
            ...breakHabit,
            status: "success",
          };
        }
        return breakHabit;
      });
      localStorage.setItem("breakHabits", JSON.stringify(state.breakHabits));
    },
    markBreakHabitFailed: (state, action: PayloadAction<string>) => {
      state.breakHabits = state.breakHabits.map((breakHabit) => {
        if (breakHabit.id === action.payload) {
          return {
            ...breakHabit,
            status: "failed",
          };
        }
        return breakHabit;
      });
      localStorage.setItem("breakHabits", JSON.stringify(state.breakHabits));
    },
  },
});
export const {
  addBreakHabit,
  deleteBreakHabit,
  updateBreakHabit,
  markBreakHabitCompleted,
  markBreakHabitFailed,
  setBreakHabits,
} = breakHabitSlice.actions;
export default breakHabitSlice.reducer;
