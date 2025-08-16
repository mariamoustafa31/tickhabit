import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Habit } from "../components/AllHabits/types/habit";

interface HabitState {
  habits: Habit[];
}

const initialState: HabitState = {
  habits: [],
};

const habitsSlice = createSlice({
  name: "habits",
  initialState,
  reducers: {
     setHabits: (state, action: PayloadAction<Habit[]>) => {
      state.habits = action.payload;
    },
    addHabit: (state, action: PayloadAction<Habit>) => {
      const newHabit = {
        ...action.payload,
        currentProgress: 0,
      };

      state.habits.push(newHabit);
      localStorage.setItem("habits", JSON.stringify(state.habits));
    },
    deleteHabit: (state, action: PayloadAction<string>) => {
      state.habits = state.habits.filter((h) => h.id !== action.payload);
      localStorage.setItem("habits", JSON.stringify(state.habits));
    },
    updateHabit: (state, action: PayloadAction<Habit>) => {
      const updatedHabit = action.payload;
      state.habits = state.habits.map((habit) =>
        habit.id === updatedHabit.id ? updatedHabit : habit
      );
      localStorage.setItem("habits", JSON.stringify(state.habits));
    },

    incrementProgress: (state, action: PayloadAction<string>) => {
      const Progress = action.payload;

      state.habits = state.habits.map((habit) => {
        if (habit.id === Progress && habit.currentProgress < habit.goal) {
          return {
            ...habit,
            currentProgress: habit.currentProgress + 1,
          };
        }
        return habit;
      });

      localStorage.setItem("habits", JSON.stringify(state.habits));
    },
    markHabitSuccess: (state, action: PayloadAction<string>) => {
      state.habits = state.habits.map((habit) =>
        habit.id === action.payload
          ? { ...habit, status: "success", currentProgress: habit.goal }
          : habit
      );
      localStorage.setItem("habits", JSON.stringify(state.habits));
    },

    markHabitFailed: (state, action: PayloadAction<string>) => {
      state.habits = state.habits.map((habit) =>
        habit.id === action.payload ? { ...habit, status: "failed" } : habit
      );
      localStorage.setItem("habits", JSON.stringify(state.habits));
    },
  },
});
export const {
  addHabit,
  deleteHabit,
  updateHabit,
  incrementProgress,
  markHabitFailed,
  markHabitSuccess,
  setHabits,
} = habitsSlice.actions;
export default habitsSlice.reducer;
